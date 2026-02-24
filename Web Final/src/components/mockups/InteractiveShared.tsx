import { useState, useEffect, useRef, useCallback, type ReactNode } from "react";
import { RotateCcw, Search, ChevronDown, X, Filter, ArrowLeft, Bookmark, MoreHorizontal, ArrowRight } from "lucide-react";

/* =========================================================
   INTERACTIVE MOCKUP SHARED — Halo, hooks, shell, search bar
   ========================================================= */

// ─── HALO TARGET ─────────────────────────────────────────
interface HaloTargetProps {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
  label?: string;
  rounded?: string;
}

export function HaloTarget({
  active,
  onClick,
  children,
  className = "",
  label,
  rounded = "rounded-lg",
}: HaloTargetProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) { setVisible(false); return; }
    const t = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(t);
  }, [active]);

  if (!active) return <div className={className}>{children}</div>;

  return (
    <div
      className={`relative cursor-pointer ${className}`}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <div className={`${visible ? "halo-active" : ""} ${rounded}`}>{children}</div>
      {visible && label && (
        <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center animate-halo-appear z-10 pointer-events-none">
          <span className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[5px] border-b-primary" />
          <span className="text-[10px] text-primary-foreground font-semibold whitespace-nowrap bg-primary px-2.5 py-1 rounded-md shadow-lg">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}

// ─── TYPING ANIMATION HOOK ───────────────────────────────
export function useTypingAnimation(text: string, speed = 80, active = false) {
  const [displayed, setDisplayed] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!active) { setDisplayed(""); setIsDone(false); return; }
    let i = 0;
    const iv = setInterval(() => {
      i++;
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
      } else {
        setIsDone(true);
        clearInterval(iv);
      }
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed, active]);

  return { displayed, isDone };
}

// ─── STREAMING TEXT HOOK ─────────────────────────────────
export function useStreamingText(
  text: string,
  wordsPerChunk = 3,
  delayMs = 80,
  active = false,
  thinkMs = 1500,
) {
  const [displayed, setDisplayed] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    if (!active) { setDisplayed(""); setIsDone(false); setIsThinking(false); return; }
    setIsThinking(true);
    const words = text.split(" ");
    let idx = 0;
    const t1 = setTimeout(() => {
      setIsThinking(false);
      const iv = setInterval(() => {
        idx += wordsPerChunk;
        if (idx >= words.length) {
          setDisplayed(text);
          setIsDone(true);
          clearInterval(iv);
        } else {
          setDisplayed(words.slice(0, idx).join(" "));
        }
      }, delayMs);
    }, thinkMs);
    return () => clearTimeout(t1);
  }, [text, wordsPerChunk, delayMs, active, thinkMs]);

  return { displayed, isDone, isThinking };
}

// ─── AUTO ADVANCE HOOK ───────────────────────────────────
export function useAutoAdvance(condition: boolean, delayMs: number, cb: () => void) {
  const ref = useRef(cb);
  useEffect(() => { ref.current = cb; });
  useEffect(() => {
    if (!condition) return;
    const t = setTimeout(() => ref.current(), delayMs);
    return () => clearTimeout(t);
  }, [condition, delayMs]);
}

// ─── CAROUSEL SLIDE HOOK ────────────────────────────────
/** Slide-out-left → advance → slide-in-right animation */
export function useCarouselSlide(advance: () => void) {
  const [anim, setAnim] = useState<"" | "out" | "in">("");
  const advRef = useRef(advance);
  useEffect(() => { advRef.current = advance; });

  const slide = useCallback(() => {
    setAnim("out");
    setTimeout(() => {
      advRef.current();
      setAnim("in");
      setTimeout(() => setAnim(""), 250);
    }, 250);
  }, []);

  const carouselClassName = anim === "out" ? "animate-slide-out-left" : anim === "in" ? "animate-slide-in-right" : "";

  return { slide, carouselClassName };
}

// ─── THINKING DOTS ───────────────────────────────────────
export function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-0.5">
      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 thinking-dot" />
      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 thinking-dot" />
      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 thinking-dot" />
    </span>
  );
}

// ─── MOCKUP SHELL ────────────────────────────────────────
interface MockupShellProps {
  children: ReactNode;
  step: number;
  totalSteps: number;
  onReset: () => void;
  /** Height class when compact, e.g. "h-[88px]". Undefined = full height. */
  compact?: string;
  /** CTA button text shown at final step */
  ctaText?: string;
  /** Micro-copy below CTA */
  ctaMicro?: string;
}

export function MockupShell({ children, step, totalSteps, onReset, compact, ctaText, ctaMicro }: MockupShellProps) {
  const isLastStep = step >= totalSteps - 1;

  return (
    // Fixed-height container — nunca mueve el viewport
    // h-[530px] / lg:h-[590px] = full mockup (380/440px) + 75px para dots + CTA
    <div className="relative h-[530px] lg:h-[590px]">

      {/* Mockup card — centrado con top-1/2 + -translate-y-1/2
          Al transicionar height, CSS recalcula -50% cada frame
          → la tarjeta crece igual hacia arriba Y hacia abajo desde su centro */}
      <div
        className={`absolute inset-x-0 top-1/2 -translate-y-1/2 bg-card border border-border rounded-2xl shadow-xl overflow-hidden flex flex-col transition-[height] duration-500 ease-out ${
          compact ?? "h-[380px] lg:h-[440px]"
        }`}
      >
        {children}
      </div>

      {/* Dots + CTA — anclados al fondo del container (fuera del mockup) */}
      <div className="absolute bottom-0 inset-x-0 flex flex-col items-center gap-1.5">
        {/* Step dots */}
        <div className="flex items-center gap-1">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                i === step ? "bg-primary scale-125" : i < step ? "bg-primary/40" : "bg-muted-foreground/20"
              }`}
            />
          ))}
        </div>

        {/* CTA + Replay — h fijo para evitar layout shift */}
        <div className="h-[60px] flex flex-col items-center justify-start">
          {isLastStep && (
            <div className="flex flex-col items-center gap-1.5 animate-cta-pop-in">
              <div className="flex items-center gap-2.5">
                {ctaText && (
                  <a
                    href="https://app.venley.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-sm font-bold rounded-full px-5 py-2.5 hover:brightness-110 transition-all no-underline animate-cta-glow"
                  >
                    {ctaText}
                    <ArrowRight size={16} />
                  </a>
                )}
                <button
                  onClick={onReset}
                  className="flex items-center gap-1 bg-secondary text-secondary-foreground text-[10px] font-medium rounded-full px-2.5 py-1.5 hover:bg-secondary/80 transition-colors border border-border"
                >
                  <RotateCcw size={10} />
                  Repetir
                </button>
              </div>
              {ctaMicro && (
                <p className="text-[11px] text-muted-foreground">{ctaMicro}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── SHARED SEARCH BAR ──────────────────────────────────
interface MockupSearchBarProps {
  searchText: string;
  placeholder?: string;
  typeLabel: string;
  showClear?: boolean;
  haloOnInput?: boolean;
  haloOnSearch?: boolean;
  onInputClick?: () => void;
  onSearchClick?: () => void;
}

export function MockupSearchBar({
  searchText,
  placeholder = "Escribe aquí para buscar...",
  typeLabel,
  showClear = false,
  haloOnInput = false,
  haloOnSearch = false,
  onInputClick = () => {},
  onSearchClick = () => {},
}: MockupSearchBarProps) {
  return (
    <div className="px-3 py-2.5 border-b border-border bg-background flex items-center gap-2 flex-shrink-0">
      <HaloTarget active={haloOnInput} onClick={onInputClick} label="Haz clic" className="flex-1" rounded="rounded-lg">
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-1.5 min-h-[30px]">
          {searchText ? (
            <span className="text-xs text-foreground">
              {searchText}
              <span className="animate-pulse text-primary">|</span>
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">{placeholder}</span>
          )}
        </div>
      </HaloTarget>
      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5 flex-shrink-0">
        {typeLabel} <ChevronDown size={10} />
      </span>
      {showClear && <X size={14} className="text-muted-foreground flex-shrink-0" />}
      <Filter size={14} className="text-muted-foreground flex-shrink-0" />
      <HaloTarget active={haloOnSearch} onClick={onSearchClick} label="Buscar" rounded="rounded-full">
        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
          <Search size={12} className="text-primary-foreground" />
        </div>
      </HaloTarget>
    </div>
  );
}

// ─── RESULTS HEADER ──────────────────────────────────────
export function MockupResultsHeader({ count = "99+" }: { count?: string }) {
  return (
    <div className="px-3 py-1.5 flex items-center justify-between bg-background/50 flex-shrink-0 border-b border-border/30">
      <span className="text-xs font-semibold text-foreground">Resultados ({count})</span>
      <span className="text-[10px] text-muted-foreground flex items-center gap-1 border border-border rounded px-2 py-0.5">
        Ordenar por: <strong className="text-foreground">Relevancia</strong>
        <ChevronDown size={10} />
      </span>
    </div>
  );
}

// ─── SENTENCIA READER MINI ──────────────────────────────
// Reusable mini sentencia reader view (TSJ format with shield)
interface SentenciaReaderProps {
  /** Show back arrow + header bar */
  showHeader?: boolean;
  /** Title in header bar */
  headerTitle?: string;
  /** Sala name */
  sala?: string;
  /** Search highlight term */
  highlight?: string;
  /** Show bookmark as filled (saved) */
  bookmarkFilled?: boolean;
}

export function SentenciaReaderMini({
  showHeader = true,
  headerTitle = "Sentencia Nro. 00018",
  sala = "Sala de Casación Civil",
  highlight = "ciudadano",
  bookmarkFilled = false,
}: SentenciaReaderProps) {
  return (
    <div className="flex-1 flex flex-col animate-fade-in overflow-hidden">
      {showHeader && (
        <>
          <div className="px-3 py-2 border-b border-border bg-background flex items-center gap-2 flex-shrink-0">
            <ArrowLeft size={14} className="text-muted-foreground" />
            <span className="text-xs font-semibold text-foreground truncate">{headerTitle}</span>
            <div className="flex-1" />
            <MoreHorizontal size={14} className="text-muted-foreground" />
            <Bookmark size={14} className={bookmarkFilled ? "text-primary fill-primary" : "text-muted-foreground"} />
          </div>
          <div className="px-3 py-1.5 border-b border-border/50 flex items-center gap-2 flex-shrink-0">
            <div className="flex-1 flex items-center gap-2 bg-background border border-border rounded px-2 py-1">
              <Search size={10} className="text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Buscar en sentencia...</span>
            </div>
          </div>
        </>
      )}
      <div className="flex-1 overflow-hidden px-4 py-3">
        {/* TSJ Shield + header */}
        <div className="text-center mb-2">
          <div className="w-10 h-10 mx-auto mb-1 rounded-full border-2 border-primary/30 bg-primary/5 flex items-center justify-center">
            <span className="text-[7px] text-primary font-black tracking-wider">TSJ</span>
          </div>
          <p className="text-[7px] text-muted-foreground uppercase tracking-wider">
            República Bolivariana de Venezuela
          </p>
          <p className="text-[7px] text-muted-foreground uppercase tracking-wide">En su nombre</p>
          <p className="text-[8px] text-foreground uppercase tracking-wider font-bold">
            Tribunal Supremo de Justicia
          </p>
          <p className="text-[8px] text-primary font-semibold uppercase tracking-wide">
            {sala}
          </p>
        </div>

        {/* Magistrado + Expediente */}
        <div className="text-center mb-2 space-y-0.5">
          <p className="text-[8px] text-muted-foreground">
            Magistrada Ponente: <span className="font-medium text-foreground">FULANA MENGANO</span>
          </p>
          <p className="text-[8px] text-muted-foreground">Exp. N° AA20-C-2024-000755</p>
        </div>

        {/* Body text */}
        <div className="border-t border-border/50 pt-2">
          <p className="text-[9px] text-foreground leading-relaxed">
            En el juicio por cobro de bolívares e indemnización por daños y perjuicios, seguido por el{" "}
            <span className="bg-yellow-300/80 dark:bg-yellow-500/40 px-0.5 rounded-sm">{highlight}</span>{" "}
            PEDRO PÉREZ, representado judicialmente por el abogado JUAN MARTÍNEZ, inscrito en el Inpreabogado bajo el N° 52.450, contra la sociedad mercantil INVERSIONES EJEMPLO, C.A., representada judicialmente por la abogada MARÍA GONZÁLEZ, se dictó sentencia en fecha 13 de noviembre de 2024.
          </p>
          <p className="text-[9px] text-foreground leading-relaxed mt-1.5">
            Contra la referida sentencia, la representación judicial del{" "}
            <span className="bg-yellow-300/80 dark:bg-yellow-500/40 px-0.5 rounded-sm">{highlight}</span>{" "}
            PEDRO PÉREZ anunció recurso de casación, el cual fue admitido y oportunamente formalizado. Hubo impugnación y réplica...
          </p>
        </div>
      </div>
    </div>
  );
}
