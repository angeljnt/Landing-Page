import { useState, useCallback } from "react";
import { Bookmark, FolderOpen, Check, Plus, ChevronDown, X, Search, MoreVertical, ChevronRight } from "lucide-react";
import {
  HaloTarget, useAutoAdvance,
  MockupShell, MockupSearchBar, MockupResultsHeader, SentenciaReaderMini,
} from "./InteractiveShared";

/* =========================================================
   COLECCIONES FLOW — 6-step guided interactive demo

   0: Sentencia results → halo on bookmark icon
   1: Bookmark modal appears → halo on existing collection
   2: Saved confirmation + "Ver colección" → halo on "Ver colección"
   3: Collection detail view → halo on first element
   4: Sentencia reader opens + replay
   ========================================================= */

const collections = [
  { name: "Responsabilidad Civil", elements: 12, color: "text-primary" },
  { name: "Derecho Laboral", elements: 8, color: "text-primary" },
  { name: "Gacetas Tributarias", elements: 15, color: "text-violet-500" },
];

const collectionElements = [
  { type: "Sentencia", title: "Sentencia Nro. 00018", meta: "Sala de Casación Civil · 13/11/2024" },
  { type: "Sentencia", title: "Sentencia Nro. 00245", meta: "Sala Constitucional · 08/10/2024" },
  { type: "Gaceta", title: "G.O. Ordinaria Nro. 43.345", meta: "13/12/2025 · 40 actos" },
];

export function ColeccionesMockup() {
  const [step, setStep] = useState(0);
  const advance = useCallback(() => setStep((s) => Math.min(s + 1, 4)), []);
  const reset = useCallback(() => setStep(0), []);

  const [savedTo, setSavedTo] = useState<string | null>(null);

  const handleSave = useCallback(() => {
    setSavedTo("Responsabilidad Civil");
    setStep(2);
  }, []);

  const handleReset = useCallback(() => {
    setStep(0);
    setSavedTo(null);
  }, []);

  return (
    <MockupShell step={step} totalSteps={5} onReset={handleReset} compact={step === 3 ? "h-fit" : undefined} ctaText="Organiza tu investigación" ctaMicro="Accede desde cualquier dispositivo · Siempre sincronizado">
      {step <= 2 ? (
        <div className="flex-1 flex flex-col relative">
          {/* Search results background */}
          <MockupSearchBar
            searchText="Ciudadano"
            typeLabel="Sentencias"
            showClear
            onInputClick={() => {}}
            onSearchClick={() => {}}
          />
          <MockupResultsHeader />
          <div className="flex-1 overflow-hidden p-3 space-y-3">
            {/* Card 1 with bookmark halo */}
            <div className="bg-card border border-border rounded-xl p-3 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-bold text-foreground">Sentencia Nro. 00018</span>
                <HaloTarget active={step === 0} onClick={advance} label="Haz clic" rounded="rounded">
                  <Bookmark size={16} className={savedTo ? "text-primary fill-primary" : "text-muted-foreground"} />
                </HaloTarget>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] text-muted-foreground">Expediente Nro. 24-755</span>
                <span className="text-[11px] text-muted-foreground">13/11/2024</span>
              </div>
              <div className="border border-border/60 rounded-lg p-2 mb-2 bg-background/50">
                <p className="text-[11px] text-foreground leading-relaxed line-clamp-2">
                  En fecha 18 de julio de 2017, el abogado Juan Martínez, actuando en su carácter de apoderado judicial del <span className="bg-yellow-300/80 dark:bg-yellow-500/40 px-0.5 rounded-sm font-medium">ciudadano</span> PEDRO PÉREZ...
                </p>
              </div>
              <span className="text-[10px] font-medium text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30 px-2 py-0.5 rounded">
                Juzgado de Sustanciación - Sala de Casación Civil
              </span>
            </div>

            {/* Card 2 static */}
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

          {/* Bookmark modal overlay */}
          {step >= 1 && step <= 2 && (
            <div className="absolute inset-0 bg-black/30 z-10 flex items-center justify-center animate-fade-in">
              <div className="bg-card border border-border rounded-2xl shadow-2xl w-[85%] max-w-[300px] overflow-hidden">
                {/* Modal header */}
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">Guardar en colección</span>
                  <X size={16} className="text-muted-foreground" />
                </div>

                {/* Collections list */}
                <div className="p-3 space-y-2">
                  {collections.map((c, i) => (
                    <HaloTarget
                      key={i}
                      active={step === 1 && i === 0}
                      onClick={handleSave}
                      label="Guardar aquí"
                      rounded="rounded-xl"
                    >
                      <div className="flex items-center gap-3 p-2.5 bg-background border border-border rounded-xl">
                        <FolderOpen size={16} className={c.color} />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-foreground">{c.name}</p>
                          <p className="text-[10px] text-muted-foreground">{c.elements} elementos</p>
                        </div>
                        {savedTo === c.name && (
                          <Check size={16} className="text-[hsl(var(--success))] animate-fade-in" />
                        )}
                      </div>
                    </HaloTarget>
                  ))}

                  {/* Create new */}
                  <div className="flex items-center gap-3 p-2.5 border-2 border-dashed border-border rounded-xl">
                    <Plus size={16} className="text-primary" />
                    <span className="text-xs text-primary font-medium">Crear nueva colección</span>
                  </div>
                </div>

                {/* Saved toast with "Ver colección" */}
                {savedTo && (
                  <div className="px-4 py-2.5 bg-[hsl(var(--success))]/10 border-t border-[hsl(var(--success))]/20 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] text-[hsl(var(--success))] font-medium flex items-center gap-1.5">
                        <Check size={12} />
                        Guardado en &quot;{savedTo}&quot;
                      </p>
                      <HaloTarget active={step === 2} onClick={advance} label="Ver" rounded="rounded">
                        <span className="text-[10px] text-primary font-semibold underline cursor-pointer">
                          Ver colección
                        </span>
                      </HaloTarget>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ) : step === 3 ? (
        /* Step 3: Collection detail view with elements */
        <div className="flex-1 flex flex-col animate-fade-in">
          <div className="px-3 py-2.5 border-b border-border bg-background flex items-center gap-2 flex-shrink-0">
            <span className="text-xs text-muted-foreground">←</span>
            <span className="text-xs font-semibold text-foreground">Responsabilidad Civil</span>
            <div className="flex-1" />
            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
              {collections[0].elements + 1}
            </span>
          </div>
          <div className="px-3 py-2 border-b border-border/50 flex-shrink-0">
            <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-2.5 py-1.5">
              <Search size={12} className="text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Buscar en colección...</span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden p-3 space-y-2">
            {collectionElements.map((el, i) => (
              <HaloTarget
                key={i}
                active={step === 3 && i === 0}
                onClick={advance}
                label="Abrir"
                rounded="rounded-xl"
                className={i > 0 ? "opacity-60" : ""}
              >
                <div className="bg-background border border-border rounded-xl p-3 flex items-center gap-2.5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[9px] font-medium text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30 px-1.5 py-0.5 rounded">
                        {el.type}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-foreground truncate">{el.title}</p>
                    <p className="text-[10px] text-muted-foreground">{el.meta}</p>
                  </div>
                  <Bookmark size={14} className="text-primary fill-primary flex-shrink-0" />
                </div>
              </HaloTarget>
            ))}
          </div>
        </div>
      ) : (
        /* Step 4: Sentencia reader view */
        <SentenciaReaderMini
          headerTitle="Sentencia Nro. 00018"
          sala="Sala de Casación Civil"
          highlight="ciudadano"
          bookmarkFilled
        />
      )}
    </MockupShell>
  );
}
