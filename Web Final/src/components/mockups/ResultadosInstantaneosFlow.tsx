import { useState } from "react";
import { Zap, Check } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

// Mockup optimizado para móvil

export function ResultadosInstantaneosMockup() {
  const [step, setStep] = useState(0);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={() => setStep(0)}
      compact="h-[360px] lg:h-[400px]"
    >
      <div className="bg-gradient-to-r from-primary/20 to-primary/10 px-3 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Zap size={16} className="text-primary" />
          <span className="text-sm font-semibold">Resultados Instantáneos</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {step === 0 && (
          <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Buscar">
            <div className="space-y-3">
              <div className="bg-card border border-dashed border-primary/30 rounded-lg p-4 text-center">
                <Zap size={24} className="mx-auto mb-2 text-primary" />
                <p className="text-xs font-medium">Búsqueda Optimizada</p>
                <p className="text-[10px] text-muted-foreground mt-1">
                  Incluso con conexión lenta
                </p>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 1 && (
          <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Ver rendimiento">
            <div className="space-y-2 animate-fade-in">
              <div className="bg-card border border-border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold">Cargando resultados...</span>
                  <Zap size={12} className="text-primary animate-pulse" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-8 bg-secondary/50 rounded animate-pulse" />
                  <div className="h-8 bg-secondary/50 rounded animate-pulse" />
                  <div className="h-8 bg-secondary/50 rounded animate-pulse" />
                </div>
              </div>

              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2 text-center">
                <p className="text-xs font-bold text-emerald-600">{'<'} 1.2s</p>
                <p className="text-[9px] text-muted-foreground">Tiempo de respuesta</p>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 2 && (
          <div className="space-y-2 animate-fade-in">
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Check size={14} className="text-primary" />
                <span className="text-xs font-semibold text-primary">Optimizaciones</span>
              </div>
              <div className="space-y-1 text-[10px] text-muted-foreground">
                <p>✓ Compresión inteligente</p>
                <p>✓ Caché local</p>
                <p>✓ Carga progresiva</p>
                <p>✓ Funciona offline</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
