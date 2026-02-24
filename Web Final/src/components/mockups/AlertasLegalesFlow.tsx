import { useState } from "react";
import { Bell, Check } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

export function AlertasLegalesMockup() {
  const [step, setStep] = useState(0);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={() => setStep(0)}
      ctaText="Configurar Alertas"
      ctaMicro="Mantente actualizado automáticamente"
    >
      <div className="bg-secondary/30 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-primary" />
          <span className="text-sm font-semibold">Alertas Legales</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {step === 0 && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">Configura notificaciones por materia:</p>

            <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Seleccionar materias">
              <div className="space-y-2">
                <label className="flex items-center gap-2 bg-card border border-border rounded-lg p-2 cursor-pointer hover:border-primary transition-colors">
                  <input type="checkbox" className="w-3 h-3" defaultChecked />
                  <span className="text-xs">Derecho Laboral</span>
                </label>
                <label className="flex items-center gap-2 bg-card border border-border rounded-lg p-2 cursor-pointer hover:border-primary transition-colors">
                  <input type="checkbox" className="w-3 h-3" />
                  <span className="text-xs">Derecho Mercantil</span>
                </label>
                <label className="flex items-center gap-2 bg-card border border-border rounded-lg p-2 cursor-pointer hover:border-primary transition-colors">
                  <input type="checkbox" className="w-3 h-3" />
                  <span className="text-xs">Derecho Constitucional</span>
                </label>
              </div>
            </HaloTarget>
          </div>
        )}

        {step === 1 && (
          <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Ver alerta recibida">
            <div className="space-y-3 animate-fade-in">
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Bell size={14} className="text-primary" />
                  <span className="text-[10px] font-semibold text-primary">Nueva Normativa</span>
                </div>
                <p className="text-xs font-medium mb-1">Reforma LOTTT</p>
                <p className="text-[10px] text-muted-foreground">
                  Gaceta 6.890 • Publicada hace 2 horas
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-3">
                <p className="text-[10px] text-muted-foreground">
                  Recibiste esta alerta porque sigues <strong>Derecho Laboral</strong>
                </p>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 2 && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Check size={14} className="text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-600">Alertas Configuradas</span>
              </div>
              <div className="space-y-1 text-[10px] text-muted-foreground">
                <p>✓ Email + notificación push</p>
                <p>✓ Filtrado por relevancia</p>
                <p>✓ Sin spam ni ruido</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
