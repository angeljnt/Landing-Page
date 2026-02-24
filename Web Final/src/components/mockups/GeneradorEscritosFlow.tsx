import { useState } from "react";
import { FileEdit, Sparkles, Check } from "lucide-react";
import { HaloTarget, MockupShell, ThinkingDots, useStreamingText } from "./InteractiveShared";

export function GeneradorEscritosMockup() {
  const [step, setStep] = useState(0);

  const aiResponse = "Honorable Tribunal: Con fundamento en el artículo 89 de la Ley Orgánica del Trabajo (Gaceta 6.076), solicito se declare con lugar la demanda por despido injustificado...";
  const { displayed, isDone, isThinking } = useStreamingText(aiResponse, 4, 60, step === 1, 1000);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={() => setStep(0)}
      ctaText="Probar Generador"
      ctaMicro="IA con fundamentos verificados"
    >
      <div className="bg-secondary/30 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <FileEdit size={16} className="text-primary" />
          <span className="text-sm font-semibold">Generador de Escritos</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {step === 0 && (
          <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Generar con IA">
            <div className="space-y-3">
              <div className="bg-card border border-border rounded-lg p-3">
                <p className="text-[10px] text-muted-foreground mb-2">Tu solicitud:</p>
                <p className="text-xs">
                  "Redacta un escrito de demanda laboral por despido injustificado"
                </p>
              </div>
              <button className="w-full bg-primary text-primary-foreground text-xs font-medium py-2 rounded-lg flex items-center justify-center gap-2">
                <Sparkles size={14} />
                Generar Escrito
              </button>
            </div>
          </HaloTarget>
        )}

        {step === 1 && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-card border border-border rounded-lg p-3">
              {isThinking && (
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles size={14} />
                  <span className="text-xs">Generando...</span>
                  <ThinkingDots />
                </div>
              )}
              {!isThinking && (
                <HaloTarget active={isDone && step === 1} onClick={() => setStep(2)} label="Ver fundamentos">
                  <p className="text-xs leading-relaxed">{displayed}</p>
                </HaloTarget>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Check size={14} className="text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-600">Fundamentos Verificados</span>
              </div>
              <div className="space-y-1 text-[10px] text-muted-foreground">
                <p>✓ Art. 89 LOTTT (Gaceta 6.076)</p>
                <p>✓ Sentencia 0123/2023 TSJ</p>
                <p>✓ 100% de data propietaria Venley</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
