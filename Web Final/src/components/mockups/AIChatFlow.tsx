import { useState, useCallback } from "react";
import { Sparkles, Send, ChevronRight } from "lucide-react";
import {
  HaloTarget, useTypingAnimation, useStreamingText, useAutoAdvance,
  MockupShell, ThinkingDots, SentenciaReaderMini,
} from "./InteractiveShared";

/* =========================================================
   AI CHAT FLOW — 6-step guided interactive demo

   0: Empty chat → halo on input
   1: Typing question → auto-advance
   2: Thinking dots → auto-advance
   3: Streaming response + sources → auto-advance when done
   4: Halo on first source in sidebar
   5: Source detail (sentencia reader) in sidebar + replay
   ========================================================= */

const QUESTION = "¿Qué tratado bilateral rige la extradición entre Venezuela y España?";
const AI_RESPONSE = 'La Sala de Casación Penal se pronunció sobre la extradición entre Venezuela y España, estableciendo que se rige por el Tratado de Extradición suscrito entre ambas naciones. En la sentencia N° 045, la Sala determinó que "no se concederá la extradición cuando los hechos que la originan estuviesen castigados con pena de muerte o pena privativa de libertad a perpetuidad."';

const sources = [
  { number: "045", chamber: "Sala de Casación Penal", caseFile: "E24-79", date: "22/02/2024", mentions: 2 },
  { number: "220", chamber: "Sala de Casación Penal", caseFile: "E21-194", date: "26/11/2021", mentions: 2 },
  { number: "113", chamber: "Sala de Casación Penal", caseFile: "E20-84", date: "04/11/2020", mentions: 2 },
];

export function AIChatMockup() {
  const [step, setStep] = useState(0);
  const advance = useCallback(() => setStep((s) => Math.min(s + 1, 5)), []);
  const reset = useCallback(() => setStep(0), []);

  const { displayed: typedQ, isDone: typingDone } = useTypingAnimation(QUESTION, 40, step >= 1);
  useAutoAdvance(typingDone && step === 1, 300, advance);

  const { displayed: streamedText, isDone: streamDone, isThinking } = useStreamingText(
    AI_RESPONSE, 4, 60, step >= 2, 1200,
  );
  // When thinking ends and streaming starts, move to step 3
  useAutoAdvance(!isThinking && step === 2 && streamedText.length > 0, 100, advance);
  // When streaming done, auto-advance to step 4 after a pause
  useAutoAdvance(streamDone && step === 3, 800, advance);

  const showSidebar = step >= 3;
  const showSourceDetail = step >= 5;

  return (
    <MockupShell step={step} totalSteps={6} onReset={reset} compact={step < 1 ? "h-[110px]" : undefined} ctaText="Prueba el asistente IA" ctaMicro="Incluido en todos los planes · 5 consultas gratis">
      {/* Title bar */}
      <div className="px-3 py-2 border-b border-border bg-background flex items-center gap-2 flex-shrink-0">
        <Sparkles size={14} className="text-primary" />
        <span className="text-xs font-semibold text-foreground truncate flex-1">Asistente Legal IA</span>
        <span className="text-[10px] font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full flex-shrink-0">
          Nuevo
        </span>
      </div>

      {/* Two-panel layout */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left: Chat — always visible */}
        <div className={`flex flex-col min-w-0 flex-1 border-r border-border`}>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {/* User message */}
            {step >= 1 && (
              <div className="animate-fade-in">
                <p className="text-[10px] text-muted-foreground mb-1">Tú</p>
                <div className="bg-background rounded-lg p-2 border border-border">
                  <p className="text-[11px] text-foreground leading-relaxed">
                    {step === 1 ? (
                      <>
                        {typedQ}
                        <span className="animate-pulse text-primary">|</span>
                      </>
                    ) : QUESTION}
                  </p>
                </div>
              </div>
            )}

            {/* AI response */}
            {step >= 2 && (
              <div className="animate-fade-in">
                <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                  <Sparkles size={10} className="text-primary" /> Venley IA
                </p>
                <div className="bg-primary/5 border border-primary/10 rounded-lg p-2">
                  {isThinking ? (
                    <div className="flex items-center gap-2">
                      <ThinkingDots />
                      <span className="text-[10px] text-muted-foreground">Analizando fuentes...</span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-foreground leading-relaxed">
                      {streamedText}
                      {!streamDone && <span className="animate-pulse text-primary">|</span>}
                    </p>
                  )}
                </div>

                {/* Follow-up questions */}
                {streamDone && step >= 3 && (
                  <div className="mt-2 space-y-1 animate-fade-in">
                    <p className="text-[9px] text-muted-foreground">¿Desea ampliar?</p>
                    <p className="text-[9px] text-primary">1. ¿Principio de especialidad?</p>
                    <p className="text-[9px] text-primary">2. ¿Garantías procesales?</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-3 py-2 border-t border-border flex-shrink-0">
            <HaloTarget active={step === 0} onClick={advance} label="Haz clic" rounded="rounded-lg" className="w-full">
              <div className="bg-background rounded-lg border border-border px-2.5 py-1.5 flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground flex-1">Escribe tu consulta legal...</span>
                <Send size={12} className="text-primary" />
              </div>
            </HaloTarget>
          </div>
        </div>

        {/* Right: Sources sidebar */}
        {showSidebar && (
          <div className={`flex-shrink-0 bg-background/50 animate-fade-in flex flex-col ${showSourceDetail ? "w-[180px]" : "w-[135px]"}`}>
            {!showSourceDetail ? (
              <>
                <div className="px-2 py-2 border-b border-border flex-shrink-0">
                  <span className="text-[10px] font-semibold text-foreground">
                    Sentencias ({sources.length})
                  </span>
                </div>
                <div className="flex-1 overflow-hidden divide-y divide-border/50">
                  {sources.map((s, i) => (
                    <HaloTarget
                      key={i}
                      active={step === 4 && i === 0}
                      onClick={advance}
                      label="Ver"
                      rounded="rounded"
                      className={i < 2 ? "border-l-2 border-l-primary" : ""}
                    >
                      <div className="px-2 py-2 flex items-start gap-1">
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-semibold text-foreground">N° {s.number}</p>
                          <p className="text-[9px] text-muted-foreground truncate">{s.chamber}</p>
                          <p className="text-[9px] text-muted-foreground">{s.caseFile}</p>
                          <p className="text-[9px] text-muted-foreground">{s.date}</p>
                          <p className="text-[9px] text-muted-foreground mt-0.5">
                            Mencionada {s.mentions} veces
                          </p>
                        </div>
                        <ChevronRight size={10} className="text-muted-foreground flex-shrink-0 mt-1" />
                      </div>
                    </HaloTarget>
                  ))}
                </div>
              </>
            ) : (
              /* Source detail: sentencia reader in sidebar */
              <SentenciaReaderMini
                showHeader={true}
                headerTitle="Sent. N° 045"
                sala="Sala de Casación Penal"
                highlight="extradición"
              />
            )}
          </div>
        )}
      </div>
    </MockupShell>
  );
}
