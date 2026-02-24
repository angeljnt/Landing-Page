import { useState } from "react";
import { Mail, TrendingUp } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

export function NewsletterLegalMockup() {
  const [step, setStep] = useState(0);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={() => setStep(0)}
      ctaText="Suscribirse"
      ctaMicro="Contenido curado semanalmente"
    >
      <div className="bg-secondary/30 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Mail size={16} className="text-primary" />
          <span className="text-sm font-semibold">Newsletter Legal</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {step === 0 && (
          <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Ver edición">
            <div className="space-y-3">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-r from-primary/20 to-primary/10 p-3 border-b border-border">
                  <h3 className="text-sm font-bold">Venley Legal Weekly</h3>
                  <p className="text-[10px] text-muted-foreground">Edición #47 • 18 Feb 2026</p>
                </div>
                <div className="p-3 space-y-2">
                  <div className="text-xs font-semibold">Esta semana:</div>
                  <div className="space-y-1.5 text-[10px]">
                    <p>• Nueva reforma mercantil (Gaceta 6.890)</p>
                    <p>• 15 sentencias laborales destacadas</p>
                    <p>• Análisis: Tendencias TSJ Q1 2026</p>
                  </div>
                </div>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 1 && (
          <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Ver detalles">
            <div className="space-y-3 animate-fade-in">
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={14} className="text-primary" />
                  <span className="text-xs font-semibold text-primary">Análisis Destacado</span>
                </div>
                <p className="text-xs font-medium mb-1">Tendencias TSJ Q1 2026</p>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Aumento del 23% en sentencias laborales. Mayor énfasis en protección del trabajador según últimos fallos...
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-card border border-border rounded p-2 text-center">
                  <p className="text-xs font-bold">15</p>
                  <p className="text-[8px] text-muted-foreground">Sentencias</p>
                </div>
                <div className="bg-card border border-border rounded p-2 text-center">
                  <p className="text-xs font-bold">3</p>
                  <p className="text-[8px] text-muted-foreground">Gacetas</p>
                </div>
                <div className="bg-card border border-border rounded p-2 text-center">
                  <p className="text-xs font-bold">1</p>
                  <p className="text-[8px] text-muted-foreground">Análisis</p>
                </div>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 2 && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
              <p className="text-xs font-semibold mb-2">Incluye:</p>
              <div className="space-y-1 text-[10px] text-muted-foreground">
                <p>✓ Resumen semanal de normativa</p>
                <p>✓ Sentencias destacadas curadas</p>
                <p>✓ Análisis de tendencias TSJ</p>
                <p>✓ Contenido seleccionado por equipo Venley</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
