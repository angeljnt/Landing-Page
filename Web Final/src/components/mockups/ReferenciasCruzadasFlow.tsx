import { useState } from "react";
import { ArrowLeftRight, ExternalLink } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

/* =========================================================
   REFERENCIAS CRUZADAS — Demo simplificado
   Muestra navegación bidireccional entre sentencia y artículos
   ========================================================= */

export function ReferenciasCruzadasMockup() {
  const [step, setStep] = useState(0);

  const handleReset = () => setStep(0);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={handleReset}
      ctaText="Ver Referencias Cruzadas"
      ctaMicro="Navegación bidireccional única en Venezuela"
    >
      {/* Header */}
      <div className="bg-secondary/30 border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowLeftRight size={16} className="text-primary" />
          <span className="text-sm font-semibold">Referencias Cruzadas</span>
        </div>
        <span className="text-xs text-muted-foreground">TSJ • Sala Social</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {step === 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Sentencia Nº 0123</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              El tribunal fundamenta su decisión en el artículo 89 de la Ley Orgánica del Trabajo...
            </p>

            <HaloTarget
              active={step === 0}
              onClick={() => setStep(1)}
              label="Click para ver artículo citado"
              className="mt-4"
            >
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 hover:bg-primary/20 transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary">Art. 89 LOTTT</span>
                  <ExternalLink size={12} className="text-primary" />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">Ver artículo completo →</p>
              </div>
            </HaloTarget>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>← Desde: Sentencia Nº 0123</span>
            </div>

            <h3 className="text-sm font-semibold">Artículo 89 - LOTTT</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              El trabajo es un hecho social y gozará de la protección del Estado...
            </p>

            <div className="bg-secondary/50 rounded-lg p-3 mt-4">
              <p className="text-[10px] font-semibold text-foreground mb-2">
                Este artículo es citado en 47 sentencias:
              </p>

              <HaloTarget
                active={step === 1}
                onClick={() => setStep(2)}
                label="Ver sentencias que citan este artículo"
              >
                <div className="space-y-1.5">
                  <div className="bg-card p-2 rounded border border-border hover:border-primary transition-colors cursor-pointer">
                    <span className="text-[10px] font-medium">Sentencia 0123 • Sala Social</span>
                  </div>
                  <div className="bg-card p-2 rounded border border-border hover:border-primary transition-colors cursor-pointer">
                    <span className="text-[10px] font-medium">Sentencia 0856 • Sala Social</span>
                  </div>
                  <div className="bg-card p-2 rounded border border-border hover:border-primary transition-colors cursor-pointer">
                    <span className="text-[10px] font-medium">Sentencia 1204 • Sala Const.</span>
                  </div>
                </div>
              </HaloTarget>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <ArrowLeftRight size={14} className="text-primary" />
                <span className="text-xs font-semibold text-primary">Navegación Bidireccional</span>
              </div>
              <p className="text-[10px] text-muted-foreground">
                ✓ Desde sentencia → ver artículos citados<br />
                ✓ Desde artículo → ver sentencias que lo citan<br />
                ✓ Red completa de relaciones legales
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className="bg-card border border-border rounded p-2">
                <p className="text-[10px] font-semibold">47</p>
                <p className="text-[9px] text-muted-foreground">Sentencias vinculadas</p>
              </div>
              <div className="bg-card border border-border rounded p-2">
                <p className="text-[10px] font-semibold">2.3M+</p>
                <p className="text-[9px] text-muted-foreground">Relaciones totales</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
