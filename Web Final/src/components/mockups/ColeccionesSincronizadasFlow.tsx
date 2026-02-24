import { useState } from "react";
import { FolderOpen, Smartphone, Monitor, RefreshCw } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

export function ColeccionesSincronizadasMockup() {
  const [step, setStep] = useState(0);

  return (
    <div className="flex justify-center items-center py-4">
      {/* iPhone Frame */}
      <div className="relative w-[280px]">
        {/* Phone body */}
        <div className="relative bg-black rounded-[38px] p-2 shadow-2xl">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[26px] bg-black rounded-b-[18px] z-10" />

          {/* Screen */}
          <div className="relative bg-background rounded-[30px] overflow-hidden h-[520px]">
            <MockupShell
              step={step}
              totalSteps={3}
              onReset={() => setStep(0)}
              compact="h-full"
            >
              <div className="bg-gradient-to-r from-primary/20 to-primary/10 px-3 py-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <FolderOpen size={16} className="text-primary" />
                  <span className="text-sm font-semibold">Colecciones</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3">
                {step === 0 && (
                  <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Ver colección">
                    <div className="space-y-2">
                      <div className="bg-card border border-border rounded-lg p-3 hover:border-primary transition-colors cursor-pointer">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold">Caso López vs. Empresa</span>
                          <RefreshCw size={12} className="text-emerald-600" />
                        </div>
                        <p className="text-[9px] text-muted-foreground">5 documentos • Sincronizado</p>
                      </div>

                      <div className="bg-card border border-border rounded-lg p-3">
                        <span className="text-xs font-semibold">Investigación Laboral</span>
                        <p className="text-[9px] text-muted-foreground">12 documentos • Móvil</p>
                      </div>

                      <div className="bg-card border border-border rounded-lg p-3">
                        <span className="text-xs font-semibold">Referencias Mercantil</span>
                        <p className="text-[9px] text-muted-foreground">8 documentos • Web</p>
                      </div>
                    </div>
                  </HaloTarget>
                )}

                {step === 1 && (
                  <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Ver sincronización">
                    <div className="space-y-3 animate-fade-in">
                      <div className="bg-card border border-border rounded-lg p-3">
                        <p className="text-xs font-semibold mb-2">Caso López vs. Empresa</p>
                        <div className="space-y-1.5 text-[10px]">
                          <div className="flex items-center justify-between py-1 border-b border-border">
                            <span>Sentencia 0123</span>
                            <span className="text-muted-foreground">TSJ</span>
                          </div>
                          <div className="flex items-center justify-between py-1 border-b border-border">
                            <span>Art. 89 LOTTT</span>
                            <span className="text-muted-foreground">Ley</span>
                          </div>
                          <div className="flex items-center justify-between py-1">
                            <span>Gaceta 6.076</span>
                            <span className="text-muted-foreground">Normativa</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2 text-center">
                        <RefreshCw size={14} className="mx-auto mb-1 text-emerald-600" />
                        <p className="text-[10px] text-emerald-600 font-medium">
                          Sincronizado con versión web
                        </p>
                      </div>
                    </div>
                  </HaloTarget>
                )}

                {step === 2 && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
                      <p className="text-xs font-semibold mb-2 text-primary">Sincronización Automática</p>
                      <div className="flex items-center justify-around mb-3">
                        <div className="text-center">
                          <Smartphone size={20} className="mx-auto mb-1 text-primary" />
                          <p className="text-[8px] text-muted-foreground">Móvil</p>
                        </div>
                        <RefreshCw size={16} className="text-primary animate-spin" style={{ animationDuration: "3s" }} />
                        <div className="text-center">
                          <Monitor size={20} className="mx-auto mb-1 text-primary" />
                          <p className="text-[8px] text-muted-foreground">Web</p>
                        </div>
                      </div>
                      <div className="space-y-1 text-[9px] text-muted-foreground">
                        <p>✓ Guarda en móvil → disponible en web</p>
                        <p>✓ Edita en web → actualiza en móvil</p>
                        <p>✓ Todo en tiempo real</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </MockupShell>
          </div>
        </div>
      </div>
    </div>
  );
}
