import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Check, X, Minus } from "lucide-react";
import venleyLogo from "@/assets/venley-logo.svg";

type Status = "yes" | "partial" | "no";
type ColumnKey = "official" | "others" | "venley";

interface ColumnData {
  status: Status;
  text: string;
}

interface ComparisonRow {
  feature: string;
  official: ColumnData;
  others: ColumnData;
  venley: ColumnData;
}

const comparisonData: ComparisonRow[] = [
  {
    feature: "Tiempo de búsqueda",
    official: { status: "no", text: "~45 min en flujo fragmentado" },
    others: { status: "partial", text: "~15 min con mejora parcial" },
    venley: { status: "yes", text: "<30 seg en flujo unificado" },
  },
  {
    feature: "Plataformas necesarias",
    official: { status: "no", text: "3-5 portales separados" },
    others: { status: "partial", text: "2-3 herramientas distintas" },
    venley: { status: "yes", text: "1 sola plataforma integrada" },
  },
  {
    feature: "Precisión de búsqueda",
    official: { status: "no", text: "Texto libre con baja precisión" },
    others: { status: "partial", text: "Filtros simples" },
    venley: { status: "yes", text: "Condicionales por campo y operador" },
  },
  {
    feature: "Verificación de fuentes",
    official: { status: "partial", text: "Manual, fuera del flujo principal" },
    others: { status: "no", text: "Verificación limitada" },
    venley: { status: "yes", text: "1 click a referencia documental" },
  },
  {
    feature: "Actualización",
    official: { status: "partial", text: "Variable por ente" },
    others: { status: "partial", text: "Inconsistente" },
    venley: { status: "yes", text: "Diaria y continua" },
  },
  {
    feature: "Experiencia móvil",
    official: { status: "no", text: "Experiencia móvil irregular" },
    others: { status: "partial", text: "Funcionalidad parcial" },
    venley: { status: "yes", text: "Web y app para uso continuo" },
  },
];

const columns: { key: ColumnKey; label: string }[] = [
  { key: "official", label: "Portales del Estado" },
  { key: "others", label: "Otras herramientas" },
  { key: "venley", label: "Venley" },
];

function StatusBadge({ status, customLabel }: { status: Status; customLabel?: string }) {
  const config = {
    yes: {
      label: "Sí",
      className: "bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]",
      icon: Check,
    },
    partial: {
      label: "Parcial",
      className: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
      icon: Minus,
    },
    no: {
      label: "No",
      className: "bg-destructive/15 text-destructive",
      icon: X,
    },
  };

  const { label, className, icon: Icon } = config[status];
  // Extract only the first word from customLabel if provided
  const displayLabel = customLabel ? customLabel.split(/[.\s]/)[0] : label;

  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap leading-[1.4] ${className}`}
    >
      <Icon size={14} strokeWidth={2.5} aria-hidden="true" />
      {displayLabel}
    </span>
  );
}

export function MobileComparisonTable() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const activeColumn = columns[activeIndex];
  const isVenley = activeColumn.key === "venley";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const goToPrev = () => {
    if (activeIndex > 0 && !isTransitioning) {
      setIsTransitioning(true);
      setActiveIndex(activeIndex - 1);
    }
  };

  const goToNext = () => {
    if (activeIndex < columns.length - 1 && !isTransitioning) {
      setIsTransitioning(true);
      setActiveIndex(activeIndex + 1);
    }
  };


  // Handle swipe on header
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    if (isTransitioning) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
      }, prefersReducedMotion ? 50 : 300);
      return () => clearTimeout(timeout);
    }
  }, [isTransitioning, prefersReducedMotion]);

  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex < columns.length - 1;

  // Dynamic styling based on active column
  const containerBorder = isVenley 
    ? "border-2 border-emerald-500" 
    : "border border-border";
  const containerBg = isVenley 
    ? "bg-emerald-50/30 dark:bg-emerald-950/20" 
    : "bg-card";

  return (
    <div className={`rounded-2xl overflow-hidden ${containerBorder} ${containerBg} transition-colors ${prefersReducedMotion ? '' : 'duration-200'}`}>
      {/* Header Selector - Single Pill */}
      <div 
        className="px-3 py-4 border-b border-border/50"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex items-center justify-center gap-2">
          {/* Left Arrow */}
          <button
            onClick={goToPrev}
            disabled={!canGoPrev}
            aria-label="Ver comparación anterior"
            className={`flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              canGoPrev 
                ? "text-muted-foreground hover:text-foreground hover:bg-secondary" 
                : "text-border/50 cursor-not-allowed"
            }`}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          {/* Active Pill */}
          <div 
            role="tab"
            aria-selected="true"
            className={`flex-1 max-w-[200px] px-5 py-3 rounded-full text-center text-sm font-semibold transition-all ${
              prefersReducedMotion ? '' : 'duration-250'
            } ${
              isVenley 
                ? "bg-card text-foreground shadow-sm border-2 border-emerald-500" 
                : "bg-card text-foreground shadow-sm border border-border"
            }`}
          >
            <span 
              key={activeColumn.key}
              className={`flex items-center justify-center gap-2 ${
                prefersReducedMotion ? '' : 'animate-fade-in'
              }`}
              style={prefersReducedMotion ? {} : { animationDuration: '200ms' }}
            >
              {isVenley && (
                <img 
                  src={venleyLogo} 
                  alt="" 
                  className="h-4 w-auto" 
                  aria-hidden="true" 
                />
              )}
              <span>{activeColumn.label}</span>
            </span>
          </div>

          {/* Right Arrow */}
          <button
            onClick={goToNext}
            disabled={!canGoNext}
            aria-label="Ver comparación siguiente"
            className={`flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              canGoNext 
                ? "text-muted-foreground hover:text-foreground hover:bg-secondary" 
                : "text-border/50 cursor-not-allowed"
            }`}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Minimal Table Body - Feature + Badge only */}
      <div role="list">
        {comparisonData.map((row, rowIndex) => {
          const data = row[activeColumn.key];
          
          return (
            <div 
              key={rowIndex}
              className={`flex items-center justify-between gap-3 px-4 py-3 ${
                rowIndex < comparisonData.length - 1 ? "border-b border-border/40" : ""
              }`}
            >
              {/* Feature name */}
              <span className="text-sm font-semibold text-foreground leading-[1.4]">
                {row.feature}
              </span>

              {/* Badge */}
              <div className="flex-shrink-0">
                <StatusBadge status={data.status} customLabel={data.text} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Dot indicators at the bottom */}
      <div className="flex justify-center gap-2 py-4 border-t border-border/50">
        {columns.map((col, index) => (
          <button
            key={col.key}
            onClick={() => {
              if (!isTransitioning && index !== activeIndex) {
                setIsTransitioning(true);
                setActiveIndex(index);
              }
            }}
            aria-label={`Ir a ${col.label}`}
            className="w-8 h-8 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
          >
            <span
              className={`w-2 h-2 rounded-full transition-colors ${
                activeIndex === index 
                  ? isVenley ? "bg-emerald-600" : "bg-primary" 
                  : "bg-border"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
