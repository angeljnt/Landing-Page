import { useState, useCallback } from "react";
import { Scale, Search, ChevronDown, Calendar, Bookmark, Plus, ArrowUpDown } from "lucide-react";
import {
  HaloTarget, useTypingAnimation, useAutoAdvance,
  MockupShell, MockupResultsHeader,
} from "./InteractiveShared";

/* =========================================================
   BUSCADOR AVANZADO FLOW — 6-step guided interactive demo

   0: Advanced search panel shown → halo on "Agregar condicional"
   1: First conditional appears (typing value) → auto-advance
   2: Halo on "Agregar condicional" for 2nd
   3: Second conditional auto-appears → auto-advance
   4: Halo on search button
   5: Results slide-down + replay
   ========================================================= */

const chamberFilters = [
  { name: "Casación Civil", active: true },
  { name: "Constitucional", active: true },
  { name: "Político-Adm.", active: false },
  { name: "Casación Social", active: false },
];

export function BuscadorAvanzadoMockup() {
  const [step, setStep] = useState(0);
  const advance = useCallback(() => setStep((s) => Math.min(s + 1, 5)), []);
  const reset = useCallback(() => setStep(0), []);

  const { displayed: filterValue, isDone: filterDone } = useTypingAnimation(
    "responsabilidad civil",
    60,
    step >= 1,
  );
  useAutoAdvance(filterDone && step === 1, 500, advance);

  // Second conditional auto-appears then auto-advances
  useAutoAdvance(step === 3, 1000, advance);

  return (
    <MockupShell step={step} totalSteps={6} onReset={reset} compact="h-fit" ctaText="Prueba el buscador" ctaMicro="Encuentra en segundos lo que antes tomaba horas">
      {step < 5 ? (
        <div className="flex-1 flex flex-col">
          {/* Advanced search panel — always visible */}
          <div className="p-3 space-y-3 flex-1 overflow-hidden">
            {/* Panel title */}
            <div className="flex items-center gap-2">
              <Search size={14} className="text-primary" />
              <span className="text-xs font-semibold text-foreground">Búsqueda Avanzada</span>
            </div>

            {/* Chamber selector */}
            <div>
              <span className="text-[10px] font-medium text-muted-foreground mb-1.5 block">Salas del TSJ</span>
              <div className="flex flex-wrap gap-1.5">
                {chamberFilters.map((c, i) => (
                  <span key={i} className={`text-[10px] px-2 py-1 rounded-full flex items-center gap-1 ${
                    c.active
                      ? "bg-primary/15 text-primary font-medium border border-primary/30"
                      : "bg-secondary text-muted-foreground border border-transparent"
                  }`}>
                    <Scale size={10} />
                    {c.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Date range */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-medium text-muted-foreground">Fecha</span>
              <div className="flex items-center gap-1 flex-1">
                <span className="text-[10px] bg-secondary text-foreground px-2 py-1 rounded flex items-center gap-1 border border-border">
                  <Calendar size={10} /> 01/01/2024
                </span>
                <span className="text-[10px] text-muted-foreground">—</span>
                <span className="text-[10px] bg-secondary text-foreground px-2 py-1 rounded flex items-center gap-1 border border-border">
                  <Calendar size={10} /> 15/01/2025
                </span>
              </div>
            </div>

            {/* Conditionals area */}
            <div>
              <span className="text-[10px] font-medium text-muted-foreground mb-1.5 block">Condicionales</span>
              <div className="bg-background rounded-lg border border-border p-2.5 space-y-2">
                {step >= 1 ? (
                  <>
                    {/* Conditional 1 — typing or done */}
                    <div className="flex items-center gap-1.5 animate-fade-in">
                      <span className="text-[10px] bg-primary/10 text-primary font-medium px-1.5 py-0.5 rounded flex items-center gap-0.5">
                        Decisión <ChevronDown size={8} />
                      </span>
                      <span className="text-[10px] bg-secondary text-muted-foreground px-1.5 py-0.5 rounded flex items-center gap-0.5">
                        contiene <ChevronDown size={8} />
                      </span>
                      <span className="text-[10px] bg-card border border-border text-foreground px-1.5 py-0.5 rounded flex-1 truncate">
                        {filterDone ? `"${filterValue}"` : `"${filterValue}`}
                        {!filterDone && <span className="animate-pulse text-primary">|</span>}
                      </span>
                    </div>

                    {/* Conditional 2 — appears at step 3+ */}
                    {step >= 3 ? (
                      <div className="flex items-center gap-1.5 animate-fade-in">
                        <span className="text-[10px] bg-primary/10 text-primary font-medium px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          Ponente <ChevronDown size={8} />
                        </span>
                        <span className="text-[10px] bg-secondary text-muted-foreground px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          contiene <ChevronDown size={8} />
                        </span>
                        <span className="text-[10px] bg-card border border-border text-foreground px-1.5 py-0.5 rounded flex-1 truncate">
                          "Pérez"
                        </span>
                      </div>
                    ) : step === 2 ? (
                      /* Halo on add conditional for 2nd */
                      <HaloTarget active={step === 2} onClick={advance} label="Agregar condicional" rounded="rounded-lg">
                        <div className="flex items-center gap-1.5 py-0.5">
                          <span className="text-[10px] text-primary font-medium flex items-center gap-1">
                            <Plus size={10} />
                            Agregar condicional
                          </span>
                        </div>
                      </HaloTarget>
                    ) : null}
                  </>
                ) : (
                  /* Empty — halo on add conditional */
                  <HaloTarget active={step === 0} onClick={advance} label="Haz clic" rounded="rounded-lg">
                    <div className="flex items-center gap-1.5 py-0.5">
                      <span className="text-[10px] text-primary font-medium flex items-center gap-1">
                        <Plus size={10} />
                        Agregar condicional
                      </span>
                    </div>
                  </HaloTarget>
                )}
              </div>
            </div>

            {/* Search button */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[10px] text-muted-foreground flex items-center gap-1 border border-border rounded px-2 py-1">
                <ArrowUpDown size={10} /> Relevancia <ChevronDown size={8} />
              </span>
              <div className="flex-1" />
              <HaloTarget active={step === 4} onClick={advance} label="Buscar" rounded="rounded-full">
                <span className="text-[10px] font-medium bg-primary text-primary-foreground px-4 py-1.5 rounded-full flex items-center gap-1.5">
                  <Search size={10} /> Buscar
                </span>
              </HaloTarget>
            </div>
          </div>
        </div>
      ) : (
        /* Step 5: Results */
        <div className="flex-1 flex flex-col animate-slide-down">
          <div className="px-3 py-2.5 border-b border-border bg-background flex items-center gap-2 flex-shrink-0">
            <div className="flex-1 flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-1.5">
              <span className="text-xs text-foreground">responsabilidad civil</span>
            </div>
            <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">Sentencias <ChevronDown size={10} /></span>
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
              <Search size={12} className="text-primary-foreground" />
            </div>
          </div>
          <div className="px-3 py-1 bg-primary/5 border-b border-primary/10 flex items-center gap-2 flex-shrink-0 flex-wrap">
            <span className="text-[10px] text-primary">Filtros activos:</span>
            <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">Casación Civil</span>
            <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">Constitucional</span>
            <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">Decisión: "responsabilidad civil"</span>
            <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">Ponente: "Pérez"</span>
          </div>
          <MockupResultsHeader count="23" />
          <div className="flex-1 overflow-hidden p-3 space-y-2.5">
            {[
              { num: "00018", exp: "24-755", date: "13/11/2024", chamber: "Sala de Casación Civil" },
              { num: "00245", exp: "23-412", date: "08/10/2024", chamber: "Sala Constitucional" },
            ].map((s, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-3 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold text-foreground">Sentencia Nro. {s.num}</span>
                  <Bookmark size={16} className="text-muted-foreground" />
                </div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] text-muted-foreground">Expediente Nro. {s.exp}</span>
                  <span className="text-[11px] text-muted-foreground">{s.date}</span>
                </div>
                <span className="text-[10px] font-medium text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30 px-2 py-0.5 rounded">
                  {s.chamber}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </MockupShell>
  );
}
