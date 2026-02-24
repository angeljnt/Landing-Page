import { useState } from "react";
import { FileText, AlertCircle, GitBranch } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

export function EvolucionNormativaMockup() {
  const [step, setStep] = useState(0);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={() => setStep(0)}
      ctaText="Ver Evolución Normativa"
      ctaMicro="Trazabilidad completa de vigencia y reformas"
    >
      <div className="bg-secondary/30 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-primary" />
          <span className="text-sm font-semibold">Evolución Normativa</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {step === 0 && (
          <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Ver contexto del artículo">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Artículo 65</h3>
                <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">LOTTT</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                El trabajo es un hecho social y gozará de la protección del Estado...
              </p>
            </div>
          </HaloTarget>
        )}

        {step === 1 && (
          <div className="space-y-3 animate-fade-in">
            <h3 className="text-sm font-semibold">Artículo 65</h3>

            <div className="space-y-2">
              <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Ver enriquecimiento completo">
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-2">
                  <div className="flex items-center gap-1.5">
                    <AlertCircle size={12} className="text-amber-600" />
                    <span className="text-[10px] font-semibold text-amber-600">Reforma vigente</span>
                  </div>
                  <p className="text-[9px] text-muted-foreground mt-1">
                    Modificado por Gaceta 6.076 • 07/05/2012
                  </p>
                </div>
              </HaloTarget>

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-2">
                <div className="flex items-center gap-1.5">
                  <GitBranch size={12} className="text-primary" />
                  <span className="text-[10px] font-semibold text-primary">23 sentencias relacionadas</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
              <p className="text-xs font-semibold mb-2">Contexto Automático:</p>
              <div className="space-y-1 text-[10px] text-muted-foreground">
                <p>✓ Reformas y derogaciones</p>
                <p>✓ Jurisprudencia vinculada</p>
                <p>✓ Artículos relacionados</p>
                <p>✓ Actualización en tiempo real</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
