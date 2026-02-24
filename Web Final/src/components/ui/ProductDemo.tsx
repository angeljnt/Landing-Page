import { useState, useId, useEffect } from "react";
import { RefreshCcw, ExternalLink, Trash2, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { DemoModal } from "@/components/ui/DemoModal";
import { Button } from "@/components/ui/button";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { useIsMobile } from "@/hooks/use-mobile";

type DataType = "sentencias" | "gacetas" | "actos";
type SearchType = "simple" | "avanzada";

interface QueryRule {
  id: string;
  field: string;
  operator: string;
  value: string;
}

const dataLabels: Record<DataType, string> = {
  sentencias: "Sentencias",
  gacetas: "Gacetas",
  actos: "Actos",
};

const searchLabels: Record<SearchType, string> = {
  simple: "Búsqueda simple",
  avanzada: "Búsqueda avanzada (precisión)",
};

// Field options per data type
const fieldOptions: Record<DataType, { value: string; label: string; type: "text" | "number" | "date" }[]> = {
  sentencias: [
    { value: "palabra_clave", label: "Palabra clave", type: "text" },
    { value: "numero", label: "Número", type: "number" },
    { value: "expediente", label: "Expediente", type: "text" },
    { value: "sala", label: "Sala", type: "text" },
    { value: "fecha", label: "Fecha", type: "date" },
  ],
  gacetas: [
    { value: "numero", label: "Número", type: "number" },
    { value: "tipo", label: "Tipo", type: "text" },
    { value: "fecha", label: "Fecha", type: "date" },
  ],
  actos: [
    { value: "palabra_clave", label: "Palabra clave", type: "text" },
    { value: "tipo_acto", label: "Tipo de acto", type: "text" },
    { value: "fecha", label: "Fecha", type: "date" },
  ],
};

const textOperators = [
  { value: "contiene", label: "contiene" },
  { value: "contiene_exactamente", label: "contiene exactamente" },
  { value: "empieza_con", label: "empieza con" },
];

const numberDateOperators = [
  { value: "igual", label: "igual a" },
  { value: "mayor_que", label: "mayor que" },
  { value: "menor_que", label: "menor que" },
  { value: "entre", label: "entre" },
];

// Sample results data
const simpleResults: Record<DataType, Array<{ title: string; meta1: string; meta2: string; date: string }>> = {
  sentencias: [
    { title: "Sentencia Nro. 654", meta1: "Expediente Nro. 21-152", meta2: "Sala de Casación Social", date: "15/12/2025" },
    { title: "Sentencia Nro. 655", meta1: "Expediente Nro. 21-152", meta2: "Sala de Casación Social", date: "15/12/2025" },
  ],
  gacetas: [
    { title: "Gaceta Oficial Nro. 43.284", meta1: "Ordinaria", meta2: "", date: "26/12/2025" },
    { title: "Gaceta Oficial Nro. 43.263", meta1: "Ordinaria", meta2: "", date: "25/11/2025" },
  ],
  actos: [
    { title: "Ley para la Regularización y Control de los Arrendamientos", meta1: "Gaceta Oficial Extraordinaria 6.053", meta2: "", date: "10/11/2012" },
    { title: "Decreto con Rango, Valor y Fuerza de Ley de Regulación del Arrendamiento Inmobiliario para el uso Comercial.", meta1: "Gaceta Oficial Ordinaria 40.418", meta2: "", date: "24/04/2014" },
  ],
};

// Phrases per data type - Sentencias only shows "prestaciones sociales"
const searchPhrases: Record<DataType, string[]> = {
  sentencias: ["prestaciones sociales"],
  gacetas: ["últimas gacetas del año"],
  actos: ["ley arrendamiento"],
};

// Animated Search Input Component with guided onboarding spotlight (coachmark style)
// Disabled on mobile for performance
function AnimatedSearchInput({ 
  prefersReducedMotion, 
  dataType,
  onSearchTriggered,
  showResults,
  wasShowingResults,
  isMobile,
}: { 
  prefersReducedMotion: boolean; 
  dataType: DataType;
  onSearchTriggered: () => void;
  showResults: boolean;
  wasShowingResults: boolean;
  isMobile: boolean;
}) {
  const phrases = searchPhrases[dataType];
  const tooltipId = useId();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  
  // Delay typing start if results were showing (wait for close animation: 500ms)
  const delayStart = wasShowingResults ? 550 : 0;
  
  // Disable typing animation on mobile for performance
  const enableTyping = !prefersReducedMotion;
  
  const { displayText, isTyping, isComplete } = useTypingAnimation({
    phrases,
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseAfterTyping: 500,
    pauseAfterDeleting: 300,
    enabled: enableTyping,
    pauseOnComplete: true,
    delayStart,
  });

  // Show onboarding when typing completes and results not shown
  useEffect(() => {
    if (isComplete && !showResults) {
      // Delay before showing scrim + halo
      const scrimTimer = setTimeout(() => setShowOnboarding(true), 180);
      return () => clearTimeout(scrimTimer);
    } else {
      setShowOnboarding(false);
      setShowTooltip(false);
    }
  }, [isComplete, showResults]);

  // Staggered tooltip appearance (100-160ms after halo)
  useEffect(() => {
    if (showOnboarding) {
      const tooltipTimer = setTimeout(() => setShowTooltip(true), 130);
      return () => clearTimeout(tooltipTimer);
    } else {
      setShowTooltip(false);
    }
  }, [showOnboarding]);

  // Handle escape to close onboarding
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showOnboarding) {
        setShowOnboarding(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [showOnboarding]);

  // On mobile, always ready to search (no animation)
  const isReadyToSearch = isMobile || (isComplete && !showResults);
  
  const handleSearch = () => {
    if (isReadyToSearch) {
      setShowOnboarding(false);
      onSearchTriggered();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && isReadyToSearch) {
      e.preventDefault();
      handleSearch();
    }
  };

  const dismissOnboarding = () => {
    setShowOnboarding(false);
  };

  // Cyan halo color for premium look
  const haloCyan = "#00D5FF";

  return (
    <div className="relative">
      {/* Click outside handler for onboarding - no visual scrim */}
      {showOnboarding && (
        <div 
          className="absolute inset-0 -m-4 lg:-m-6 z-10 pointer-events-auto"
          onClick={dismissOnboarding}
          aria-hidden="true"
        />
      )}

      <div 
        className="relative flex items-center w-full bg-background border border-border rounded-lg px-4 py-3 min-h-[48px] z-20"
        role="search"
        aria-label="Demo de campo de búsqueda"
      >
        {/* Text display - no left icon */}
        <span className="text-sm text-foreground flex-1 truncate">
          {prefersReducedMotion || isMobile ? (
            // Static text on mobile for performance
            phrases[0]
          ) : (
            <>
              {displayText}
              {!isComplete && (
                <span 
                  className="inline-block w-0.5 h-4 bg-foreground ml-0.5 align-middle animate-pulse"
                  aria-hidden="true"
                />
              )}
            </>
          )}
        </span>
        
        {/* Right side buttons: [Filters] [Search] */}
        <div className="flex items-center gap-1 ml-3">
          {/* Filters Button */}
          <button
            aria-label="Filtros"
            className="p-2 rounded-md transition-colors text-muted-foreground hover:text-foreground hover:bg-secondary min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <SlidersHorizontal size={18} aria-hidden="true" />
          </button>

          {/* Search Button with spotlight halo */}
          <div className="relative">
            <button
              onClick={handleSearch}
              onKeyDown={handleKeyDown}
              disabled={!isReadyToSearch}
              aria-disabled={!isReadyToSearch}
              aria-describedby={showTooltip ? tooltipId : undefined}
              aria-expanded={showResults}
              aria-label="Buscar"
              className={`
                relative p-2 rounded-md
                min-h-[44px] min-w-[44px] flex items-center justify-center
                focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring
                ${isReadyToSearch 
                  ? 'text-foreground hover:bg-secondary cursor-pointer' 
                  : 'text-muted-foreground/40 cursor-default'
                }
                ${showOnboarding ? 'z-30' : ''}
              `}
              style={{
                transition: prefersReducedMotion ? 'none' : 'background-color 0.15s ease, transform 0.1s ease',
              }}
            >
              {/* Cyan neon halo - premium spotlight */}
              <span 
                className="absolute rounded-lg pointer-events-none"
                aria-hidden="true"
                style={{
                  inset: '-6px',
                  background: 'transparent',
                  border: showOnboarding ? `2px solid ${haloCyan}` : '2px solid transparent',
                  boxShadow: showOnboarding 
                    ? `0 0 0 4px rgba(0,213,255,0.15), 0 0 16px rgba(0,213,255,0.25), 0 0 28px rgba(0,213,255,0.12)`
                    : 'none',
                  opacity: showOnboarding ? 1 : 0,
                  transform: showOnboarding ? 'scale(1)' : 'scale(0.97)',
                  transition: prefersReducedMotion 
                    ? 'opacity 0.08s ease-out' 
                    : 'opacity 0.32s ease-out, transform 0.32s cubic-bezier(0.2,0.8,0.2,1), box-shadow 0.32s ease-out',
                  animation: showOnboarding && !prefersReducedMotion 
                    ? 'halo-breathe 2.4s ease-in-out infinite' 
                    : 'none',
                }}
              />
              <Search size={18} className="relative z-10" aria-hidden="true" />
            </button>
            
            {/* Tooltip "clic aquí" - staggered entrance */}
            <div 
              id={tooltipId}
              role="tooltip"
              className="absolute bottom-full left-1/2 mb-3 z-40 pointer-events-none"
              style={{
                transform: `translateX(-50%) translateY(${showTooltip ? '0' : '6px'})`,
                opacity: showTooltip ? 1 : 0,
                transition: prefersReducedMotion 
                  ? 'opacity 0.08s ease-out' 
                  : 'opacity 0.24s ease-out, transform 0.24s cubic-bezier(0.2,0.8,0.2,1)',
              }}
            >
              <div 
                className="flex items-center gap-1 px-3 py-1.5 bg-foreground text-background text-xs font-medium rounded-lg whitespace-nowrap pointer-events-auto"
                style={{
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                }}
              >
                <span>clic aquí</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    dismissOnboarding();
                  }}
                  aria-label="Cerrar ayuda"
                  className="ml-1 p-0.5 rounded hover:bg-background/20 transition-colors"
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </div>
              {/* Tooltip arrow */}
              <span 
                className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-foreground"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes for subtle breathing animation */}
      <style>{`
        @keyframes halo-breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.012); }
        }
      `}</style>
    </div>
  );
}

export function ProductDemo() {
  const [dataType, setDataType] = useState<DataType>("sentencias");
  const [searchType, setSearchType] = useState<SearchType>("simple");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [wasShowingResults, setWasShowingResults] = useState(false);
  const [rules, setRules] = useState<QueryRule[]>([
    { id: "1", field: "palabra_clave", operator: "contiene", value: "" },
  ]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const isMobile = useIsMobile();

  const dataTabId = useId();
  const searchTabId = useId();

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const addRule = () => {
    const newId = Date.now().toString();
    setRules([...rules, { id: newId, field: fieldOptions[dataType][0].value, operator: "contiene", value: "" }]);
  };

  const removeRule = (id: string) => {
    if (rules.length > 1) {
      setRules(rules.filter(rule => rule.id !== id));
    }
  };

  const updateRule = (id: string, updates: Partial<QueryRule>) => {
    setRules(rules.map(rule => rule.id === id ? { ...rule, ...updates } : rule));
  };

  const getOperatorsForField = (fieldValue: string) => {
    const field = fieldOptions[dataType].find(f => f.value === fieldValue);
    if (field?.type === "text") return textOperators;
    return numberDateOperators;
  };

  const results = simpleResults[dataType];
  const transitionClass = prefersReducedMotion ? "" : "transition-all";

  return (
    <>
      <div 
        className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden"
        role="region"
        aria-label="Demo interactiva del producto Venley"
      >
        {/* Browser Frame */}
        <div className="bg-secondary/50 px-4 py-3 flex items-center gap-2 border-b border-border">
          <div className="flex gap-1.5" aria-hidden="true">
            <div className="w-3 h-3 rounded-full bg-destructive/60" />
            <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-4))]/60" />
            <div className="w-3 h-3 rounded-full bg-[hsl(var(--success))]/60" />
          </div>
          <div className="flex-1 mx-4">
            <div className="bg-background rounded-md px-3 py-1.5 text-xs text-muted-foreground text-center">
              app.venley.ai
            </div>
          </div>
        </div>

        {/* Demo Content */}
        <div className="p-4 lg:p-6">
          {/* Toggle A: Data Type - Accessible Tabs (scrollable on mobile) */}
          <div 
            role="tablist" 
            aria-label="Tipo de datos"
            className="flex bg-secondary rounded-lg p-1 mb-4 overflow-x-auto"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {(Object.keys(dataLabels) as DataType[]).map((type, index) => (
              <button
                key={type}
                role="tab"
                id={`${dataTabId}-${type}`}
                aria-selected={dataType === type}
                aria-controls={`${dataTabId}-panel`}
                tabIndex={dataType === type ? 0 : -1}
                onClick={() => { setWasShowingResults(showResults); setDataType(type); setShowResults(false); }}
                onKeyDown={(e) => {
                  const types = Object.keys(dataLabels) as DataType[];
                  if (e.key === "ArrowRight") {
                    const next = types[(index + 1) % types.length];
                    setDataType(next);
                    document.getElementById(`${dataTabId}-${next}`)?.focus();
                  } else if (e.key === "ArrowLeft") {
                    const prev = types[(index - 1 + types.length) % types.length];
                    setDataType(prev);
                    document.getElementById(`${dataTabId}-${prev}`)?.focus();
                  }
                }}
                className={`flex-1 min-w-[80px] py-2.5 px-3 text-sm font-medium rounded-md ${transitionClass} focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  dataType === type
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {dataLabels[type]}
              </button>
            ))}
          </div>

          {/* Toggle B: Search Type - Accessible Tabs (scrollable on mobile) */}
          <div 
            role="tablist" 
            aria-label="Modo de búsqueda"
            className="flex bg-secondary rounded-lg p-1 mb-6 overflow-x-auto"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {(Object.keys(searchLabels) as SearchType[]).map((type, index) => (
              <button
                key={type}
                role="tab"
                id={`${searchTabId}-${type}`}
                aria-selected={searchType === type}
                aria-controls={`${searchTabId}-panel`}
                tabIndex={searchType === type ? 0 : -1}
                onClick={() => setSearchType(type)}
                onKeyDown={(e) => {
                  const types = Object.keys(searchLabels) as SearchType[];
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    const next = types[(index + 1) % types.length];
                    setSearchType(next);
                    document.getElementById(`${searchTabId}-${next}`)?.focus();
                  }
                }}
                className={`flex-1 min-w-[140px] py-2.5 px-3 text-sm font-medium rounded-md ${transitionClass} focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  searchType === type
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {searchLabels[type]}
              </button>
            ))}
          </div>

          {/* Tab Panels */}
          <div 
            id={`${searchTabId}-panel`}
            role="tabpanel"
            aria-labelledby={`${searchTabId}-${searchType}`}
          >
            {searchType === "simple" ? (
              /* Simple Search - Results View */
              <div className="relative">
                {/* Animated Search Input - Only in Simple Search */}
                <AnimatedSearchInput 
                  key={dataType} 
                  prefersReducedMotion={prefersReducedMotion} 
                  dataType={dataType}
                  onSearchTriggered={() => setShowResults(true)}
                  showResults={showResults}
                  wasShowingResults={wasShowingResults}
                  isMobile={isMobile}
                />
                
                {/* Results Section - Different speeds for open vs close */}
                <div 
                  className="overflow-hidden"
                  style={{
                    maxHeight: showResults ? '1000px' : '0',
                    opacity: showResults ? 1 : 0,
                    transform: showResults ? 'translateY(0)' : 'translateY(12px)',
                    transition: prefersReducedMotion 
                      ? 'none' 
                      : showResults
                        ? 'max-height 2.5s cubic-bezier(0.16,1,0.3,1), opacity 2.2s ease-out, transform 2.2s cubic-bezier(0.16,1,0.3,1)'
                        : 'max-height 0.5s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease-out, transform 0.4s cubic-bezier(0.4,0,0.2,1)',
                  }}
                  aria-live="polite"
                  aria-hidden={!showResults}
                >
                  <div className="pt-4 space-y-3">
                    {/* Results Header */}
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <span className="text-sm font-medium text-foreground">Resultados (99+)</span>
                      <span className="text-xs text-muted-foreground">Ordenar por: Relevancia</span>
                    </div>

                    {/* Result Cards - 1 column on mobile */}
                    <div className="grid grid-cols-1 gap-3">
                      {results.map((result, index) => (
                        <article
                          key={index}
                          onClick={() => setIsModalOpen(true)}
                          className={`bg-background border border-border rounded-lg p-4 hover:shadow-md cursor-pointer ${transitionClass}`}
                        >
                          <div className="flex items-start justify-between gap-4 mb-2 flex-wrap">
                            <h4 className="text-sm font-semibold text-foreground">
                              {result.title}
                            </h4>
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {result.date}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground mb-3 space-y-0.5">
                            <p>{result.meta1}</p>
                            {result.meta2 && <p>{result.meta2}</p>}
                          </div>
                          <button 
                            onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}
                            className="text-xs text-primary hover:underline flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded min-h-[44px] min-w-[44px] py-2"
                            aria-label={`Ver fuente verificable de ${result.title}`}
                          >
                            Ver fuente verificable <ExternalLink size={12} aria-hidden="true" />
                          </button>
                        </article>
                      ))}
                    </div>

                    {/* Blurred Results - CTA */}
                    <div 
                      onClick={() => setIsModalOpen(true)}
                      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setIsModalOpen(true); }}
                      role="button"
                      tabIndex={0}
                      aria-label="Ver más resultados - Solicitar demo corporativa"
                      className={`relative bg-background border border-border rounded-lg p-4 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-h-[80px]`}
                    >
                      <div className="blur-sm select-none" aria-hidden="true">
                        <h4 className="text-sm font-medium text-foreground line-clamp-1 mb-2">
                          Más resultados disponibles...
                        </h4>
                        <p className="text-xs text-muted-foreground">Ver todos los resultados</p>
                      </div>
                      <div className={`absolute inset-0 flex items-center justify-center bg-card/80 rounded-lg group-hover:bg-primary/5 ${transitionClass}`}>
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-full min-h-[44px]">
                          Vista corporativa (demo)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Advanced Search - Query Builder (no Y/O logic visible) */
              <div className="space-y-4">
                {/* Query Rules - stacked on mobile */}
                <div className="space-y-4" role="list" aria-label="Condiciones de búsqueda">
                  {rules.map((rule, index) => (
                    <div 
                      key={rule.id} 
                      role="listitem" 
                      className="bg-background border border-border rounded-lg p-3 lg:p-4"
                    >
                      {/* Rule number indicator */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-muted-foreground">
                          Condición {index + 1}
                        </span>
                        <button
                          onClick={() => removeRule(rule.id)}
                          disabled={rules.length === 1}
                          aria-label={`Eliminar condición ${index + 1}`}
                          className="p-2 text-muted-foreground hover:text-destructive disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded min-h-[44px] min-w-[44px] flex items-center justify-center"
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                      
                      {/* Fields - stacked on mobile, row on desktop */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                        <div>
                          <label 
                            htmlFor={`field-${rule.id}`}
                            className="block text-xs font-medium text-foreground mb-1.5"
                          >
                            Campo
                          </label>
                          <select
                            id={`field-${rule.id}`}
                            value={rule.field}
                            onChange={(e) => {
                              const newOperators = getOperatorsForField(e.target.value);
                              updateRule(rule.id, { 
                                field: e.target.value,
                                operator: newOperators[0].value
                              });
                            }}
                            className="w-full px-3 py-2.5 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring min-h-[44px]"
                          >
                            {fieldOptions[dataType].map(field => (
                              <option key={field.value} value={field.value}>{field.label}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label 
                            htmlFor={`operator-${rule.id}`}
                            className="block text-xs font-medium text-foreground mb-1.5"
                          >
                            Operador
                          </label>
                          <select
                            id={`operator-${rule.id}`}
                            value={rule.operator}
                            onChange={(e) => updateRule(rule.id, { operator: e.target.value })}
                            className="w-full px-3 py-2.5 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring min-h-[44px]"
                          >
                            {getOperatorsForField(rule.field).map(op => (
                              <option key={op.value} value={op.value}>{op.label}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label 
                            htmlFor={`value-${rule.id}`}
                            className="block text-xs font-medium text-foreground mb-1.5"
                          >
                            Valor
                          </label>
                          <input
                            id={`value-${rule.id}`}
                            type="text"
                            value={rule.value}
                            onChange={(e) => updateRule(rule.id, { value: e.target.value })}
                            placeholder="Escribe aquí..."
                            className="w-full px-3 py-2.5 bg-card border border-border rounded-md text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring min-h-[44px]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Rule Button */}
                <button
                  onClick={addRule}
                  className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded py-2 min-h-[44px]"
                >
                  <Plus size={16} aria-hidden="true" />
                  Añadir condición
                </button>

                {/* Search Button */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full mt-4 gap-2 min-h-[48px] text-base"
                  variant="default"
                >
                  <Search size={18} aria-hidden="true" />
                  Buscar
                </Button>
              </div>
            )}
          </div>

          {/* Update Badge */}
          <div className="mt-6 pt-4 border-t border-border flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <RefreshCcw size={14} className="text-primary" aria-hidden="true" />
            <span>Siempre al día</span>
          </div>
        </div>
      </div>

      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}