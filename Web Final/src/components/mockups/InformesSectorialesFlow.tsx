import { useState } from "react";
import { FileBarChart, Building2, Download } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";

export function InformesSectorialesMockup() {
  const [step, setStep] = useState(0);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={() => setStep(0)}
      ctaText="Solicitar Informe"
      ctaMicro="Enterprise - Co-branded con tu firma"
    >
      <div className="bg-secondary/30 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <FileBarChart size={16} className="text-primary" />
          <span className="text-sm font-semibold">Informes Sectoriales</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {step === 0 && (
          <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Ver informe">
            <div className="space-y-3">
              <div className="bg-gradient-to-br from-primary/20 via-primary/10 to-background rounded-lg p-4 border border-primary/30">
                <div className="flex items-center gap-2 mb-3">
                  <Building2 size={16} className="text-primary" />
                  <span className="text-xs font-bold">Informe Sectorial Q1 2026</span>
                </div>
                <h3 className="text-sm font-bold mb-2">Derecho Laboral en Venezuela</h3>
                <p className="text-[10px] text-muted-foreground mb-3">
                  Análisis de 247 sentencias TSJ • Tendencias y precedentes
                </p>
                <div className="flex items-center justify-between text-[9px] text-muted-foreground">
                  <span>Co-branded: Tu Firma + Venley</span>
                  <Download size={10} />
                </div>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 1 && (
          <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Ver contenido">
            <div className="space-y-3 animate-fade-in">
              <div className="bg-card border border-border rounded-lg p-3">
                <p className="text-xs font-semibold mb-2">Contenido del Informe:</p>
                <div className="space-y-2 text-[10px]">
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-bold">1.</span>
                    <span>Resumen Ejecutivo</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-bold">2.</span>
                    <span>Análisis de Sentencias Clave</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-bold">3.</span>
                    <span>Tendencias y Precedentes</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-bold">4.</span>
                    <span>Recomendaciones Prácticas</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-card border border-border rounded p-2 text-center">
                  <p className="text-xs font-bold">247</p>
                  <p className="text-[8px] text-muted-foreground">Sentencias analizadas</p>
                </div>
                <div className="bg-card border border-border rounded p-2 text-center">
                  <p className="text-xs font-bold">45</p>
                  <p className="text-[8px] text-muted-foreground">Páginas</p>
                </div>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 2 && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
              <p className="text-xs font-semibold mb-2">Informes Enterprise:</p>
              <div className="space-y-1 text-[10px] text-muted-foreground">
                <p>✓ Co-branded con tu firma</p>
                <p>✓ Data propietaria exclusiva Venley</p>
                <p>✓ Análisis personalizado por sector</p>
                <p>✓ Thought leadership para clientes</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
