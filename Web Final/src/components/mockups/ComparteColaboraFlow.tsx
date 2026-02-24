import { useState } from "react";
import { FolderOpen, Share2, QrCode, Scan } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

export function ComparteColaboraMockup() {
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
              {/* Header */}
              <div className="bg-gradient-to-r from-primary/20 to-primary/10 px-3 py-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FolderOpen size={16} className="text-primary" />
                    <span className="text-sm font-semibold">Mis Colecciones</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">3 colecciones</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-3">
                {step === 0 && (
                  <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Compartir colección">
                    <div className="space-y-2">
                      <div className="bg-card border border-border rounded-lg p-3 hover:border-primary transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold">Caso López vs. Empresa</span>
                          <button className="p-1.5 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors">
                            <Share2 size={12} className="text-primary" />
                          </button>
                        </div>
                        <p className="text-[9px] text-muted-foreground">5 documentos • Actualizada hoy</p>
                      </div>

                      <div className="bg-card border border-border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold">Investigación Laboral</span>
                          <button className="p-1.5 rounded-md bg-muted hover:bg-muted/80 transition-colors">
                            <Share2 size={12} className="text-muted-foreground" />
                          </button>
                        </div>
                        <p className="text-[9px] text-muted-foreground">12 documentos • 3 días atrás</p>
                      </div>

                      <div className="bg-card border border-border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold">Referencias Mercantil</span>
                          <button className="p-1.5 rounded-md bg-muted hover:bg-muted/80 transition-colors">
                            <Share2 size={12} className="text-muted-foreground" />
                          </button>
                        </div>
                        <p className="text-[9px] text-muted-foreground">8 documentos • 1 semana</p>
                      </div>

                      <div className="bg-primary/10 border border-primary/30 rounded-lg p-2 mt-3">
                        <p className="text-[9px] text-primary font-medium">
                          💡 Toca compartir para generar código QR
                        </p>
                      </div>
                    </div>
                  </HaloTarget>
                )}

                {step === 1 && (
                  <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Ver instrucciones">
                    <div className="space-y-3 animate-fade-in">
                      <div className="bg-card border border-border rounded-lg p-4 text-center">
                        <p className="text-xs font-semibold mb-3">Caso López vs. Empresa</p>

                        {/* QR Code Mockup */}
                        <div className="bg-white rounded-lg p-3 inline-block mb-3">
                          <div className="w-32 h-32 bg-gradient-to-br from-foreground to-foreground/80 rounded-md grid grid-cols-8 gap-[2px] p-1">
                            {Array.from({ length: 64 }).map((_, i) => (
                              <div
                                key={i}
                                className={`${
                                  Math.random() > 0.5 ? "bg-white" : "bg-transparent"
                                } rounded-[1px]`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-center gap-1.5 text-primary mb-2">
                          <QrCode size={14} />
                          <span className="text-[10px] font-medium">Código QR generado</span>
                        </div>

                        <p className="text-[9px] text-muted-foreground">
                          5 documentos listos para compartir
                        </p>
                      </div>

                      <div className="bg-muted/50 rounded-lg p-2">
                        <p className="text-[9px] text-muted-foreground text-center">
                          Muestra este código para que tu equipo escanee y acceda a la colección
                        </p>
                      </div>
                    </div>
                  </HaloTarget>
                )}

                {step === 2 && (
                  <div className="space-y-3 animate-fade-in">
                    <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Scan size={16} className="text-primary" />
                        <p className="text-xs font-semibold text-primary">Cómo funciona</p>
                      </div>

                      <div className="space-y-2 text-[10px] text-foreground">
                        <div className="flex gap-2">
                          <span className="flex-shrink-0 font-semibold">1.</span>
                          <p>Genera el QR desde cualquier colección</p>
                        </div>
                        <div className="flex gap-2">
                          <span className="flex-shrink-0 font-semibold">2.</span>
                          <p>Tu equipo escanea con su app Venley</p>
                        </div>
                        <div className="flex gap-2">
                          <span className="flex-shrink-0 font-semibold">3.</span>
                          <p>La colección se importa automáticamente</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2.5">
                      <p className="text-[9px] text-emerald-600 font-medium text-center">
                        ✓ Sin necesidad de email o contactos
                      </p>
                      <p className="text-[9px] text-emerald-600 font-medium text-center">
                        ✓ Comparte en segundos
                      </p>
                    </div>

                    <div className="bg-card border border-border rounded-lg p-2.5">
                      <p className="text-[9px] text-muted-foreground">
                        💡 Ideal para compartir investigaciones con colegas en reuniones o auditorías
                      </p>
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
