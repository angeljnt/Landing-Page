import { useState, useCallback } from "react";
import { Brain, SearchCheck, FileEdit, ShieldCheck, Send } from "lucide-react";
import {
  HaloTarget, useTypingAnimation, useStreamingText, useAutoAdvance,
  MockupShell, ThinkingDots,
} from "./InteractiveShared";

/* =========================================================
   FOUR AGENTS FLOW — Realistic prompt-based workflow

   Layout: Left sidebar (4 agents) + Center (chat) + Right sidebar (doc editor)

   Flow:
   0: Select Analista
   1: Click input to write
   2: Type question → auto
   3: Analista responds → auto
   4: Select Redactor
   5: Click input to write
   6: Type question → auto
   7: Redactor responds + doc editor appears → auto
   8: Select Revisor
   9: Click input to write
   10: Type question → auto
   11: Revisor responds with counterarguments → done
   ========================================================= */

const ANALISTA_QUESTION = "Analiza este caso y dame el encuadre jurídico principal";
const REDACTOR_QUESTION = "Redacta una demanda formal basada en el análisis anterior";
const REVISOR_QUESTION = "Revisa el escrito y dame posibles contraargumentos de la contraparte";

const CASE_INPUT = "Cliente despedido sin justa causa después de 8 años. Empresa alega abandono de cargo. Cliente tiene correos confirmando permisos médicos.";

const DRAFT_DOCUMENT = `DEMANDA POR DESPIDO INJUSTIFICADO

I. HECHOS

El ciudadano Juan Pérez prestó servicios para la empresa XYZ, C.A. durante 8 años continuos (marzo 2016 - marzo 2024).

En fecha 15 de marzo de 2024, el trabajador solicitó permiso médico debidamente documentado mediante constancia del IVSS.

La empresa procedió a despedir alegando "abandono de cargo" sin considerar la documentación médica presentada.

II. FUNDAMENTOS DE DERECHO

Según LOTTT Art. 79, el despido injustificado genera derecho a reenganche e indemnización.

La jurisprudencia reiterada de la Sala Social del TSJ establece que la carga probatoria del abandono corresponde al empleador.

III. PETITORIO

Se solicita:
- Reenganche inmediato
- Pago de salarios caídos
- Indemnización por antigüedad (8 años)`;

const agents = [
  {
    id: "analista",
    name: "Analista",
    icon: Brain,
    description: "Encuadre jurídico",
    color: "text-blue-600",
    bgColor: "bg-blue-500/10",
    response: "Identificados 3 aspectos jurídicos principales: (1) Despido injustificado bajo LOTTT Art. 79, (2) Carga probatoria del abandono recae en empleador según jurisprudencia TSJ, (3) Indemnización por antigüedad calculada sobre 8 años de servicio. Los correos médicos documentados constituyen evidencia clave que refuta la alegación de abandono.",
  },
  {
    id: "investigador",
    name: "Investigador",
    icon: SearchCheck,
    description: "Búsqueda de evidencia",
    color: "text-green-600",
    bgColor: "bg-green-500/10",
    response: "",
  },
  {
    id: "redactor",
    name: "Redactor",
    icon: FileEdit,
    description: "Construcción de escritos",
    color: "text-purple-600",
    bgColor: "bg-purple-500/10",
    response: "Demanda completa generada con estructura formal: (I) Hechos del caso con cronología, (II) Fundamentos de derecho citando LOTTT y jurisprudencia TSJ, (III) Petitorio solicitando reenganche y salarios caídos. El documento completo aparece en el panel derecho para revisión.",
  },
  {
    id: "revisor",
    name: "Revisor",
    icon: ShieldCheck,
    description: "Auditoría final",
    color: "text-orange-600",
    bgColor: "bg-orange-500/10",
    response: "Auditoría completada. Contraargumentos probables de la contraparte identificados:",
    counterarguments: [
      { level: "Crítico", text: "Empleador podría alegar que las notificaciones médicas fueron tardías o no cumplieron procedimiento interno" },
      { level: "Medio", text: "Empresa puede argumentar que hubo incumplimientos previos no documentados en el historial laboral" },
      { level: "Leve", text: "Defensa podría cuestionar la continuidad real del servicio en los últimos meses" },
    ],
  },
];

export function FourAgentsMockup() {
  const [step, setStep] = useState(0);
  const advance = useCallback(() => setStep((s) => Math.min(s + 1, 11)), []);
  const reset = useCallback(() => setStep(0), []);

  // Step 2: Typing Analista question
  const { displayed: typedAnalistaQ, isDone: analistaQDone } = useTypingAnimation(
    `${CASE_INPUT}\n\n${ANALISTA_QUESTION}`, 30, step >= 2
  );
  useAutoAdvance(analistaQDone && step === 2, 500, advance);

  // Step 3: Analista response
  const { displayed: analistaText, isDone: analistaDone, isThinking: analistaThinking } = useStreamingText(
    agents[0].response, 4, 50, step >= 3, 1200,
  );
  useAutoAdvance(analistaDone && step === 3, 1200, advance);

  // Step 6: Typing Redactor question
  const { displayed: typedRedactorQ, isDone: redactorQDone } = useTypingAnimation(
    REDACTOR_QUESTION, 30, step >= 6
  );
  useAutoAdvance(redactorQDone && step === 6, 500, advance);

  // Step 7: Redactor response
  const { displayed: redactorText, isDone: redactorDone, isThinking: redactorThinking } = useStreamingText(
    agents[2].response, 4, 50, step >= 7, 1500,
  );
  useAutoAdvance(redactorDone && step === 7, 1200, advance);

  // Step 10: Typing Revisor question
  const { displayed: typedRevisorQ, isDone: revisorQDone } = useTypingAnimation(
    REVISOR_QUESTION, 30, step >= 10
  );
  useAutoAdvance(revisorQDone && step === 10, 500, advance);

  // Step 11: Revisor response
  const { displayed: revisorText, isDone: revisorDone, isThinking: revisorThinking } = useStreamingText(
    agents[3].response, 4, 50, step >= 11, 1500,
  );

  const selectedAgent =
    step >= 0 && step <= 3 ? "analista" :
    step >= 4 && step <= 7 ? "redactor" :
    step >= 8 ? "revisor" : null;

  const showDocEditor = step >= 7;

  return (
    <MockupShell
      step={step}
      totalSteps={12}
      onReset={reset}
      ctaText="Ver sistema multi-agente"
      ctaMicro="Exclusivo Plan Corporativo · Inducción incluida"
    >
      {/* Title bar */}
      <div className="px-3 py-2 border-b border-border bg-background flex items-center gap-2 flex-shrink-0">
        <Brain size={14} className="text-primary" />
        <span className="text-xs font-semibold text-foreground truncate flex-1">
          Sistema Multi-Agente
        </span>
        <span className="text-[10px] font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full flex-shrink-0">
          {step === 0 ? "Listo" : step >= 11 ? "Completado" : `Paso ${Math.ceil(step / 4)}/3`}
        </span>
      </div>

      {/* Three-panel layout */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left sidebar: Agent selector */}
        <div className="w-[140px] border-r border-border bg-background/50 flex-shrink-0">
          <div className="p-2 border-b border-border">
            <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wide">
              Agentes
            </p>
          </div>
          <div className="p-2 space-y-2">
            {agents.map((agent) => {
              const Icon = agent.icon;
              const isSelected = selectedAgent === agent.id;
              const isClickable =
                (step === 0 && agent.id === "analista") ||
                (step === 4 && agent.id === "redactor") ||
                (step === 8 && agent.id === "revisor");
              const isDisabled = agent.id === "investigador";

              return (
                <HaloTarget
                  key={agent.id}
                  active={isClickable}
                  onClick={isClickable ? advance : undefined}
                  label="Clic"
                  rounded="rounded-lg"
                >
                  <button
                    className={`w-full p-2 rounded-lg border transition-all text-left ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : isClickable
                        ? "border-border bg-background hover:bg-muted/50"
                        : "border-border/50 bg-background/50 opacity-40 cursor-not-allowed"
                    }`}
                    disabled={!isClickable}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon size={12} className={isSelected ? agent.color : "text-muted-foreground"} />
                      <p className={`text-[10px] font-semibold ${isSelected ? "text-foreground" : "text-muted-foreground"}`}>
                        {agent.name}
                      </p>
                    </div>
                    <p className="text-[8px] text-muted-foreground leading-tight">
                      {agent.description}
                    </p>
                  </button>
                </HaloTarget>
              );
            })}
          </div>
        </div>

        {/* Center: Chat */}
        <div className={`flex flex-col min-w-0 ${showDocEditor ? "flex-[1.5]" : "flex-[2]"} border-r border-border`}>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {/* Analista conversation */}
            {step >= 2 && (
              <div className="animate-fade-in">
                <p className="text-[10px] text-muted-foreground mb-1">Tú</p>
                <div className="bg-background rounded-lg p-2.5 border border-border">
                  <p className="text-[11px] text-foreground leading-relaxed whitespace-pre-wrap">
                    {step === 2 ? (
                      <>
                        {typedAnalistaQ}
                        <span className="animate-pulse text-primary">|</span>
                      </>
                    ) : `${CASE_INPUT}\n\n${ANALISTA_QUESTION}`}
                  </p>
                </div>
              </div>
            )}

            {step >= 3 && (
              <div className="animate-fade-in">
                <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                  <Brain size={10} className="text-blue-600" /> Analista
                </p>
                <div className="bg-blue-500/5 border border-blue-500/10 rounded-lg p-2.5">
                  {analistaThinking ? (
                    <div className="flex items-center gap-2">
                      <ThinkingDots />
                      <span className="text-[10px] text-muted-foreground">Analizando caso...</span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-foreground leading-relaxed">
                      {analistaText}
                      {!analistaDone && <span className="animate-pulse text-primary">|</span>}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Redactor conversation */}
            {step >= 6 && (
              <div className="animate-fade-in">
                <p className="text-[10px] text-muted-foreground mb-1">Tú</p>
                <div className="bg-background rounded-lg p-2.5 border border-border">
                  <p className="text-[11px] text-foreground leading-relaxed">
                    {step === 6 ? (
                      <>
                        {typedRedactorQ}
                        <span className="animate-pulse text-primary">|</span>
                      </>
                    ) : REDACTOR_QUESTION}
                  </p>
                </div>
              </div>
            )}

            {step >= 7 && (
              <div className="animate-fade-in">
                <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                  <FileEdit size={10} className="text-purple-600" /> Redactor
                </p>
                <div className="bg-purple-500/5 border border-purple-500/10 rounded-lg p-2.5">
                  {redactorThinking ? (
                    <div className="flex items-center gap-2">
                      <ThinkingDots />
                      <span className="text-[10px] text-muted-foreground">Redactando demanda...</span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-foreground leading-relaxed">
                      {redactorText}
                      {!redactorDone && <span className="animate-pulse text-primary">|</span>}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Revisor conversation */}
            {step >= 10 && (
              <div className="animate-fade-in">
                <p className="text-[10px] text-muted-foreground mb-1">Tú</p>
                <div className="bg-background rounded-lg p-2.5 border border-border">
                  <p className="text-[11px] text-foreground leading-relaxed">
                    {step === 10 ? (
                      <>
                        {typedRevisorQ}
                        <span className="animate-pulse text-primary">|</span>
                      </>
                    ) : REVISOR_QUESTION}
                  </p>
                </div>
              </div>
            )}

            {step >= 11 && (
              <div className="animate-fade-in">
                <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                  <ShieldCheck size={10} className="text-orange-600" /> Revisor
                </p>
                <div className="bg-orange-500/5 border border-orange-500/10 rounded-lg p-2.5">
                  {revisorThinking ? (
                    <div className="flex items-center gap-2">
                      <ThinkingDots />
                      <span className="text-[10px] text-muted-foreground">Auditando documento...</span>
                    </div>
                  ) : (
                    <>
                      <p className="text-[11px] text-foreground leading-relaxed mb-3">
                        {revisorText}
                        {!revisorDone && <span className="animate-pulse text-primary">|</span>}
                      </p>
                      {revisorDone && (
                        <div className="space-y-2 mt-3">
                          {agents[3].counterarguments.map((arg, idx) => (
                            <div key={idx} className="bg-background rounded-lg p-2 border border-border">
                              <div className="flex items-start gap-2">
                                <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
                                  arg.level === "Crítico" ? "bg-red-100 text-red-700" :
                                  arg.level === "Medio" ? "bg-yellow-100 text-yellow-700" :
                                  "bg-blue-100 text-blue-700"
                                }`}>
                                  {arg.level}
                                </span>
                                <p className="text-[10px] text-foreground leading-relaxed flex-1">
                                  {arg.text}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Input area */}
          <div className="px-3 py-2 border-t border-border flex-shrink-0">
            <HaloTarget
              active={step === 1 || step === 5 || step === 9}
              onClick={(step === 1 || step === 5 || step === 9) ? advance : undefined}
              label="Escribe aquí"
              rounded="rounded-lg"
              className="w-full"
            >
              <div className="bg-background rounded-lg border border-border px-2.5 py-1.5 flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground flex-1">
                  Escribe tu consulta al agente...
                </span>
                <Send size={12} className="text-primary" />
              </div>
            </HaloTarget>
          </div>
        </div>

        {/* Right sidebar: Document editor */}
        {showDocEditor && (
          <div className="flex-[1.3] bg-background animate-fade-in flex flex-col">
            <div className="px-3 py-2 border-b border-border flex items-center gap-2">
              <FileEdit size={12} className="text-purple-600" />
              <span className="text-[10px] font-semibold text-foreground">
                Escrito Generado
              </span>
              <span className="text-[8px] text-muted-foreground ml-auto">
                Borrador v1
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-3 bg-background">
              <div className="font-mono text-[9px] leading-relaxed text-foreground whitespace-pre-wrap">
                {DRAFT_DOCUMENT}
              </div>
            </div>
            <div className="px-3 py-2 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-muted/30 rounded px-2 py-1">
                  <p className="text-[8px] text-muted-foreground">
                    3 secciones · 420 palabras
                  </p>
                </div>
                <button className="text-[8px] text-primary hover:underline">
                  Exportar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MockupShell>
  );
}
