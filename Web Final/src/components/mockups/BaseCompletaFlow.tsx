import { useState } from "react";
import { Search, FileText, Scale, ScrollText } from "lucide-react";
import { HaloTarget, MockupShell, useTypingAnimation } from "./InteractiveShared";

export function BaseCompletaMockup() {
  const [step, setStep] = useState(0);
  const { displayed, isDone } = useTypingAnimation("Contrato", 100, step === 0);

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
      {/* Mobile-style header */}
      <div className="bg-gradient-to-r from-primary/20 to-primary/10 px-3 py-4 border-b border-border">
        <HaloTarget active={step === 0} onClick={() => setStep(1)} label="Buscar">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={displayed}
              readOnly
              placeholder="Buscar sentencias, gacetas..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-background border border-border rounded-lg"
            />
          </div>
        </HaloTarget>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {step === 1 && (
          <HaloTarget active={step === 1} onClick={() => setStep(2)} label="Ver resultado">
            <div className="space-y-2 animate-fade-in">
              <div className="bg-card border border-border rounded-lg p-2.5 hover:border-primary transition-colors cursor-pointer">
                <div className="flex items-center gap-2 mb-1">
                  <Scale size={12} className="text-primary" />
                  <span className="text-[10px] font-semibold">Sentencia TSJ</span>
                </div>
                <p className="text-xs font-medium mb-1">Caso: Contrato de trabajo</p>
                <p className="text-[9px] text-muted-foreground line-clamp-2">
                  Sala Social • Expediente 0123 • 2024
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-2.5">
                <div className="flex items-center gap-2 mb-1">
                  <FileText size={12} className="text-primary" />
                  <span className="text-[10px] font-semibold">Gaceta Oficial</span>
                </div>
                <p className="text-xs font-medium mb-1">Ley de Contrataciones</p>
                <p className="text-[9px] text-muted-foreground">
                  Gaceta 6.890 • 2024
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-2.5">
                <div className="flex items-center gap-2 mb-1">
                  <ScrollText size={12} className="text-primary" />
                  <span className="text-[10px] font-semibold">Acto Jurídico</span>
                </div>
                <p className="text-xs font-medium mb-1">Decreto de Contratos</p>
                <p className="text-[9px] text-muted-foreground">
                  MPPS • 2024
                </p>
              </div>
            </div>
          </HaloTarget>
        )}

        {step === 2 && (
          <div className="space-y-2 animate-fade-in">
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
              <p className="text-xs font-semibold mb-2 text-primary">Base de Datos Completa</p>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center">
                  <p className="text-xs font-bold">258K+</p>
                  <p className="text-[8px] text-muted-foreground">Sentencias</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold">6K+</p>
                  <p className="text-[8px] text-muted-foreground">Gacetas</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold">18K+</p>
                  <p className="text-[8px] text-muted-foreground">Actos</p>
                </div>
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
