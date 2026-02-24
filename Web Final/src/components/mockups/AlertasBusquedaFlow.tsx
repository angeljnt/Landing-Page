import { useState } from "react";
import { Bell, Check, Search } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

/* =========================================================
   ALERTAS POR BÚSQUEDA — Demo simplificado
   Muestra cómo guardar una búsqueda y activar alertas
   ========================================================= */

export function AlertasBusquedaMockup() {
  const [step, setStep] = useState(0);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={() => setStep(0)}
      ctaText="Configurar Alerta"
      ctaMicro="Monitoreo proactivo personalizado"
    >
      <div className="bg-secondary/30 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-primary" />
          <span className="text-sm font-semibold">Alertas por Búsqueda</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {step === 0 && (
          <div className="space-y-3">
            {/* Search bar */}
            <div className="bg-card border border-border rounded-lg px-3 py-2 flex items-center gap-2">
              <Search size={14} className="text-muted-foreground" />
              <span className="text-xs text-foreground">amparo constitucional acción de protección</span>
            </div>

            <p className="text-[10px] text-muted-foreground">3 resultados encontrados</p>

            {/* Results */}
            <div className="space-y-2">
              <div className="bg-card border border-border rounded-lg p-2">
                <p className="text-[10px] font-semibold">Sentencia 0234 • Sala Constitucional</p>
                <p className="text-[9px] text-muted-foreground">15/01/2024</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-2">
                <p className="text-[10px] font-semibold">Sentencia 0189 • Sala Constitucional</p>
                <p className="text-[9px] text-muted-foreground">08/12/2023</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-2">
                <p className="text-[10px] font-semibold">Sentencia 0156 • Sala Constitucional</p>
                <p className="text-[9px] text-muted-foreground">22/11/2023</p>
              </div>
            </div>

            <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Crear alerta">
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 hover:bg-primary/20 transition-colors cursor-pointer mt-4">
                <div className="flex items-center gap-2">
                  <Bell size={14} className="text-primary" />
                  <span className="text-xs font-semibold text-primary">
                    Alertarme cuando aparezcan resultados nuevos para esta búsqueda
                  </span>
                </div>
              </div>
            </HaloTarget>
          </div>
        )}

        {step === 1 && (
          <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Confirmar alerta">
            <div className="space-y-3 animate-fade-in">
              <div className="bg-card border border-border rounded-lg p-3">
                <p className="text-xs font-semibold mb-2">Configurar Alerta</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-0.5 w-3 h-3" defaultChecked />
                    <div className="flex-1">
                      <p className="text-[10px] font-medium">Email</p>
                      <p className="text-[9px] text-muted-foreground">contacto@bufete.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-0.5 w-3 h-3" defaultChecked />
                    <div className="flex-1">
                      <p className="text-[10px] font-medium">Notificación push</p>
                      <p className="text-[9px] text-muted-foreground">En la app Venley</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/50 rounded-lg p-3">
                <p className="text-[10px] font-semibold mb-1">Búsqueda guardada:</p>
                <p className="text-[9px] text-muted-foreground">
                  "amparo constitucional acción de protección"
                </p>
              </div>

              <div className="bg-primary text-primary-foreground rounded-lg px-4 py-2.5 text-center cursor-pointer hover:bg-primary/90 transition-colors">
                <span className="text-xs font-semibold">Activar Alerta</span>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 2 && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Check size={14} className="text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-600">Alerta Configurada</span>
              </div>
              <p className="text-[10px] text-muted-foreground">
                Recibirás una notificación cada vez que se publique una sentencia nueva que coincida con tu búsqueda.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-3">
              <p className="text-[10px] font-semibold mb-2">Ventajas:</p>
              <div className="space-y-1 text-[9px] text-muted-foreground">
                <p>✓ Monitoreo automático 24/7</p>
                <p>✓ Sin necesidad de buscar manualmente</p>
                <p>✓ Alerta instantánea cuando se publica contenido nuevo</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
