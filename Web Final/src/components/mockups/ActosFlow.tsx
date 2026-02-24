import { useState, useCallback } from "react";
import { Bookmark, ChevronLeft, ChevronRight, ArrowLeft, Search, MoreHorizontal } from "lucide-react";
import {
  HaloTarget, useTypingAnimation, useAutoAdvance, useCarouselSlide,
  MockupShell, MockupSearchBar, MockupResultsHeader,
} from "./InteractiveShared";

/* =========================================================
   ACTOS FLOW — 6-step guided interactive demo

   0: Empty search → halo on input
   1: Typing "decreto trabajo" → auto-advance
   2: Halo on search button
   3: Results slide-down → halo on carousel arrow
   4: Carousel slides (different act, no highlight) → halo on title
   5: Act reader view (law text) + replay
   ========================================================= */

const SEARCH_TERM = "decreto trabajo";

const actSnippets = [
  {
    text: "",
    highlight: "Decreto",
    after: " N° 8.938, mediante el cual se dicta el Decreto con Rango, Valor Fuerza de Ley Orgánica del Trabajo, los Trabajadores y las Trabajadoras",
    hasHighlight: true,
  },
  {
    text: "Resolución N° DG-2025-003, mediante la cual se establecen las Normas de Contratación Pública para los entes descentralizados",
    highlight: "",
    after: "",
    hasHighlight: false,
  },
];

export function ActosMockup() {
  const [step, setStep] = useState(0);
  const advance = useCallback(() => setStep((s) => Math.min(s + 1, 5)), []);
  const reset = useCallback(() => setStep(0), []);

  const { displayed, isDone } = useTypingAnimation(SEARCH_TERM, 80, step >= 1);
  useAutoAdvance(isDone && step === 1, 400, advance);

  const { slide: carouselSlide, carouselClassName } = useCarouselSlide(advance);

  const searchText = step === 0 ? "" : step === 1 ? displayed : SEARCH_TERM;
  const snippetIdx = step >= 4 ? 1 : 0;

  return (
    <MockupShell step={step} totalSteps={6} onReset={reset} compact={step < 3 ? "h-[88px]" : undefined} ctaText="Busca actos normativos" ctaMicro="Texto completo buscable · Acceso inmediato">
      {step < 5 ? (
        <div className="flex-1 flex flex-col">
          <MockupSearchBar
            searchText={searchText}
            typeLabel="Actos"
            showClear={step >= 2}
            haloOnInput={step === 0}
            haloOnSearch={step === 2}
            onInputClick={advance}
            onSearchClick={advance}
          />

          {step >= 3 && (
            <div className="flex-1 flex flex-col animate-slide-down">
              <MockupResultsHeader count="42" />
              <div className="flex-1 overflow-hidden p-3 space-y-3">
                {/* Card 1 — interactive with carousel */}
                <div className="bg-card border border-border rounded-xl p-3 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <HaloTarget active={step === 4} onClick={advance} label="Ver acto" rounded="rounded">
                      <span className="text-sm font-bold text-foreground">Decreto N° 8.938 — LOTTT</span>
                    </HaloTarget>
                    <Bookmark size={16} className="text-muted-foreground" />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-muted-foreground">G.O. Ordinaria Nro. 43.345</span>
                    <span className="text-[11px] text-muted-foreground">Pág. 1</span>
                  </div>
                  {/* Carousel snippet */}
                  <div className={`border border-border/60 rounded-lg p-2.5 mb-2 bg-background/50 ${carouselClassName}`}>
                    <p className="text-[11px] text-foreground leading-relaxed line-clamp-3">
                      {actSnippets[snippetIdx].hasHighlight ? (
                        <>
                          <span className="bg-yellow-300/80 dark:bg-yellow-500/40 px-0.5 rounded-sm font-medium">
                            {actSnippets[snippetIdx].highlight}
                          </span>
                          {actSnippets[snippetIdx].after}
                        </>
                      ) : (
                        actSnippets[snippetIdx].text
                      )}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${snippetIdx === 0 ? "bg-primary" : "bg-muted-foreground/30"}`} />
                      <span className={`w-2 h-2 rounded-full ${snippetIdx === 1 ? "bg-primary" : "bg-muted-foreground/30"}`} />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-6 h-6 rounded border border-border flex items-center justify-center">
                        <ChevronLeft size={12} className="text-muted-foreground" />
                      </span>
                      <HaloTarget active={step === 3} onClick={carouselSlide} label="Siguiente" rounded="rounded">
                        <span className="w-6 h-6 rounded border border-border flex items-center justify-center">
                          <ChevronRight size={12} className="text-muted-foreground" />
                        </span>
                      </HaloTarget>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30 px-2 py-0.5 rounded inline-block">
                    Decreto
                  </span>
                </div>

                {/* Card 2 — static */}
                <div className="bg-card border border-border rounded-xl p-3 shadow-sm opacity-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-foreground">Resolución N° DG-2025-003</span>
                    <Bookmark size={16} className="text-muted-foreground" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-muted-foreground">G.O. Ordinaria Nro. 43.345</span>
                    <span className="text-[11px] text-muted-foreground">Pág. 24</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Step 5: Act reader view (law text) */
        <div className="flex-1 flex flex-col animate-fade-in">
          <div className="px-3 py-2 border-b border-border bg-background flex items-center gap-2 flex-shrink-0">
            <ArrowLeft size={14} className="text-muted-foreground" />
            <span className="text-xs font-semibold text-foreground truncate">Decreto N° 8.938 — LOTTT</span>
            <div className="flex-1" />
            <MoreHorizontal size={14} className="text-muted-foreground" />
            <Bookmark size={14} className="text-muted-foreground" />
          </div>
          <div className="px-3 py-1.5 border-b border-border/50 flex items-center gap-2 flex-shrink-0">
            <div className="flex-1 flex items-center gap-2 bg-background border border-border rounded px-2 py-1">
              <Search size={10} className="text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Buscar en acto...</span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden px-4 py-3">
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider font-bold mb-1">
              Decreto con Rango, Valor y Fuerza de Ley Orgánica del Trabajo
            </p>
            <p className="text-[9px] text-muted-foreground mb-3">
              G.O. Ordinaria Nro. 43.345 · Pág. 1 · 13/12/2025
            </p>
            <div className="space-y-2.5">
              <div>
                <p className="text-[10px] font-bold text-foreground mb-0.5">Artículo 1.</p>
                <p className="text-[10px] text-foreground leading-relaxed">
                  Esta Ley tiene por objeto proteger al trabajo como hecho social y garantizar los derechos de los trabajadores y de las trabajadoras, creadores de la riqueza socialmente producida.
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-foreground mb-0.5">Artículo 2.</p>
                <p className="text-[10px] text-foreground leading-relaxed">
                  Las normas contenidas en esta Ley y las que deriven de ella, son de orden público y de aplicación imperativa, obligatoria e inmediata, priorizando la aplicación de los principios de justicia social...
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-foreground mb-0.5">Artículo 3.</p>
                <p className="text-[10px] text-foreground leading-relaxed">
                  Esta Ley regirá las situaciones y relaciones jurídicas derivadas del trabajo como hecho social...
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </MockupShell>
  );
}
