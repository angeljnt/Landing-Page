import { useState, useCallback } from "react";
import { Bookmark, ChevronLeft, ChevronRight } from "lucide-react";
import {
  HaloTarget, useTypingAnimation, useAutoAdvance, useCarouselSlide,
  MockupShell, MockupSearchBar, MockupResultsHeader, SentenciaReaderMini,
} from "./InteractiveShared";

/* =========================================================
   SENTENCIAS FLOW — 6-step guided interactive demo

   0: Empty search → halo on input
   1: Typing "Ciudadano" → auto-advance
   2: Halo on search button
   3: Results slide-down → halo on carousel arrow
   4: Carousel slides → halo on card title
   5: Sentencia reader view (TSJ format) + replay
   ========================================================= */

const SEARCH_TERM = "Ciudadano";

const snippets = [
  {
    text: "En fecha 18 de julio de 2017, el abogado Juan Martínez, inscrito en el Inpreabogado bajo el N° 52.450, actuando en su carácter de apoderado judicial del ",
    highlight: "ciudadano",
    after: " PEDRO PÉREZ, titular de la cédula de identidad N° 13.799.511...",
  },
  {
    text: "...actuando en su carácter de Presidente de la Comisión Electoral del SINDICATO UNIFICADO DE TRABAJADORES, promovió escrito de pruebas a favor del ",
    highlight: "ciudadano",
    after: " CARLOS RAMÍREZ, titular de la cédula N° 18.074.795...",
  },
];

export function SentenciasMockup() {
  const [step, setStep] = useState(0);
  const advance = useCallback(() => setStep((s) => Math.min(s + 1, 5)), []);
  const reset = useCallback(() => setStep(0), []);

  const { displayed, isDone } = useTypingAnimation(SEARCH_TERM, 100, step >= 1);
  useAutoAdvance(isDone && step === 1, 400, advance);

  const { slide: carouselSlide, carouselClassName } = useCarouselSlide(advance);

  const searchText = step === 0 ? "" : step === 1 ? displayed : SEARCH_TERM;
  const snippetIdx = step >= 4 ? 1 : 0;

  return (
    <MockupShell step={step} totalSteps={6} onReset={reset} compact={step < 3 ? "h-[88px]" : undefined} ctaText="Busca sentencias ahora" ctaMicro="Regístrate en 30 segundos · Consultas ilimitadas">
      {step < 5 ? (
        <div className="flex-1 flex flex-col">
          <MockupSearchBar
            searchText={searchText}
            typeLabel="Sentencias"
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
                    <HaloTarget active={step === 4} onClick={advance} label="Ver sentencia" rounded="rounded">
                      <span className="text-sm font-bold text-foreground">Sentencia Nro. 00018</span>
                    </HaloTarget>
                    <Bookmark size={16} className="text-muted-foreground" />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-muted-foreground">Expediente Nro. 24-755</span>
                    <span className="text-[11px] text-muted-foreground">13/11/2024</span>
                  </div>
                  {/* Carousel snippet */}
                  <div className={`border border-border/60 rounded-lg p-2.5 mb-2 bg-background/50 ${carouselClassName}`}>
                    <p className="text-[11px] text-foreground leading-relaxed line-clamp-3">
                      {snippets[snippetIdx].text}
                      <span className="bg-yellow-300/80 dark:bg-yellow-500/40 px-0.5 rounded-sm font-medium">
                        {snippets[snippetIdx].highlight}
                      </span>
                      {snippets[snippetIdx].after}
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
                    Juzgado de Sustanciación - Sala de Casación Civil
                  </span>
                </div>

                {/* Card 2 — static */}
                <div className="bg-card border border-border rounded-xl p-3 shadow-sm opacity-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-foreground">Sentencia Nro. 00245</span>
                    <Bookmark size={16} className="text-muted-foreground" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-muted-foreground">Expediente Nro. 23-412</span>
                    <span className="text-[11px] text-muted-foreground">08/10/2024</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <SentenciaReaderMini
          headerTitle="Sentencia Nro. 00018"
          sala="Sala de Casación Civil"
          highlight="ciudadano"
        />
      )}
    </MockupShell>
  );
}
