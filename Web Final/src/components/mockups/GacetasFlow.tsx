import { useState, useCallback } from "react";
import { Bookmark, ChevronLeft, ChevronRight, ArrowLeft, Search, MoreHorizontal } from "lucide-react";
import {
  HaloTarget, useTypingAnimation, useAutoAdvance, useCarouselSlide,
  MockupShell, MockupSearchBar, MockupResultsHeader,
} from "./InteractiveShared";

/* =========================================================
   GACETAS FLOW — 6-step guided interactive demo

   0: Empty search → halo on input
   1: Typing "Decreto 8938" → auto-advance
   2: Halo on search button
   3: Results slide-down → halo on carousel arrow
   4: Carousel slides (different act, no highlight) → halo on title
   5: PDF reader view (full window) + replay
   ========================================================= */

const SEARCH_TERM = "Decreto 8938";

const actSnippets = [
  {
    text: "",
    highlight: "Decreto N° 8.938",
    after: ", mediante el cual se dicta el Decreto con Rango, Valor Fuerza de Ley Orgánica del Trabajo, los Trabajadores y las Trabajadoras",
    hasHighlight: true,
  },
  {
    text: "Resolución N° DG-2013-045, mediante la cual se establecen las Normas de Seguridad Social para los Trabajadores y Trabajadoras del Sector Público",
    highlight: "",
    after: "",
    hasHighlight: false,
  },
];

export function GacetasMockup() {
  const [step, setStep] = useState(0);
  const advance = useCallback(() => setStep((s) => Math.min(s + 1, 5)), []);
  const reset = useCallback(() => setStep(0), []);

  const { displayed, isDone } = useTypingAnimation(SEARCH_TERM, 80, step >= 1);
  useAutoAdvance(isDone && step === 1, 400, advance);

  const { slide: carouselSlide, carouselClassName } = useCarouselSlide(advance);

  const searchText = step === 0 ? "" : step === 1 ? displayed : SEARCH_TERM;
  const snippetIdx = step >= 4 ? 1 : 0;

  return (
    <MockupShell step={step} totalSteps={6} onReset={reset} compact={step < 3 ? "h-[88px]" : undefined} ctaText="Explora gacetas ahora" ctaMicro="Disponibles al instante de su publicación oficial · Consultas ilimitadas">
      {step < 5 ? (
        <div className="flex-1 flex flex-col">
          <MockupSearchBar
            searchText={searchText}
            typeLabel="Gacetas"
            showClear={step >= 2}
            haloOnInput={step === 0}
            haloOnSearch={step === 2}
            onInputClick={advance}
            onSearchClick={advance}
          />

          {step >= 3 && (
            <div className="flex-1 flex flex-col animate-slide-down">
              <MockupResultsHeader />
              <div className="flex-1 overflow-hidden p-3 space-y-3">
                {/* Card 1 — interactive */}
                <div className="bg-card border border-border rounded-xl p-3 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <HaloTarget active={step === 4} onClick={advance} label="Ver gaceta" rounded="rounded">
                      <span className="text-sm font-bold text-foreground">Gaceta Oficial Ordinaria Nro. 123234</span>
                    </HaloTarget>
                    <Bookmark size={16} className="text-muted-foreground" />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-muted-foreground">Actos Contenidos: 40</span>
                    <span className="text-[11px] text-muted-foreground">13/12/2025</span>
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
                </div>

                {/* Card 2 — static */}
                <div className="bg-card border border-border rounded-xl p-3 shadow-sm opacity-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-foreground">Gaceta Oficial Extraordinaria Nro. 6.116</span>
                    <Bookmark size={16} className="text-muted-foreground" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-muted-foreground">Actos Contenidos: 12</span>
                    <span className="text-[11px] text-muted-foreground">29/11/2013</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Step 5: PDF reader view — FULL WINDOW */
        <div className="flex-1 flex flex-col animate-fade-in">
          <div className="px-3 py-2 border-b border-border bg-background flex items-center gap-2 flex-shrink-0">
            <ArrowLeft size={14} className="text-muted-foreground" />
            <span className="text-xs font-semibold text-foreground truncate">Gaceta Oficial Ordinaria Nro 123234</span>
            <div className="flex-1" />
            <MoreHorizontal size={14} className="text-muted-foreground" />
            <Bookmark size={14} className="text-muted-foreground" />
          </div>
          <div className="px-3 py-1.5 border-b border-border/50 flex items-center gap-2 flex-shrink-0">
            <div className="flex-1 flex items-center gap-2 bg-background border border-border rounded px-2 py-1">
              <Search size={10} className="text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Buscar en Gaceta...</span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden bg-muted/30 flex items-start justify-center p-2">
            <div className="bg-white dark:bg-card border border-border shadow-md w-full h-full px-5 py-4 overflow-hidden">
              <div className="text-center mb-2">
                <p className="text-[11px] font-black text-foreground tracking-wider leading-tight" style={{ fontFamily: "serif" }}>
                  GACETA OFICIAL
                </p>
                <p className="text-[8px] text-foreground tracking-wider" style={{ fontFamily: "serif" }}>
                  DE LA REPÚBLICA BOLIVARIANA DE VENEZUELA
                </p>
                <div className="border-t border-b border-foreground/30 my-1.5 py-1">
                  <p className="text-[7px] text-muted-foreground">
                    AÑO CXLI — MES II Caracas, viernes 13 de diciembre de 2025
                  </p>
                </div>
                <p className="text-[8px] text-muted-foreground">N° 123.234</p>
              </div>
              <div className="text-center mb-2">
                <p className="text-[8px] text-muted-foreground uppercase tracking-wider font-bold">Sumario</p>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-[7px] text-muted-foreground uppercase font-semibold mb-0.5">Presidencia de la República</p>
                  <p className="text-[8px] text-foreground leading-relaxed">
                    <span className="bg-yellow-300/80 dark:bg-yellow-500/40 px-0.5 rounded-sm font-medium">Decreto N° 8.938</span>, mediante el cual se dicta el Decreto con Rango, Valor y Fuerza de Ley Orgánica del Trabajo, los Trabajadores y las Trabajadoras
                  </p>
                </div>
                <div>
                  <p className="text-[7px] text-muted-foreground uppercase font-semibold mb-0.5">Ministerio del Poder Popular para el Trabajo</p>
                  <p className="text-[8px] text-foreground leading-relaxed">
                    Resolución N° DG-2013-045, mediante la cual se establecen las Normas de Seguridad Social para los Trabajadores y Trabajadoras del Sector Público
                  </p>
                </div>
                <div>
                  <p className="text-[7px] text-muted-foreground uppercase font-semibold mb-0.5">Servicio Nacional Integrado de Administración Aduanera y Tributaria</p>
                  <p className="text-[8px] text-foreground leading-relaxed">
                    Providencia N° SNAT/2025/0012, que establece el Calendario de Contribuyentes Especiales
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </MockupShell>
  );
}
