import { useState, useEffect, useRef } from "react";
import { Search, MessageSquare, Scale, Sparkles, ArrowRight, MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/use-in-view";
import { useTypingAnimation, useStreamingText, ThinkingDots } from "@/components/mockups/InteractiveShared";

const useCases = [
  {
    icon: Search,
    title: "Busca con lenguaje natural",
    description: "Haz una consulta clara y recibe contexto legal útil.",
    query: "Busca sentencias sobre responsabilidad civil extracontractual del 2024",
    result: "12 sentencias encontradas con criterios vinculantes de la Sala de Casación Civil...",
    tags: ["Sent. N° 312", "Sent. N° 489", "+10 más"],
  },
  {
    icon: MessageSquare,
    title: "Pregunta y verifica",
    description: "Recibe una síntesis inicial con referencias para validar.",
    query: "¿Qué dice el TSJ sobre la prescripción en materia laboral?",
    result: "Según la Sala de Casación Social, la prescripción de las acciones laborales se rige por el artículo 61 de la LOTTT...",
    tags: ["Sent. N° 1.185", "Sent. N° 742", "Sent. N° 203"],
  },
  {
    icon: Scale,
    title: "Acelera tu análisis",
    description: "Reduce tiempo de lectura sin perder trazabilidad documental.",
    query: "¿Existe jurisprudencia sobre tutela judicial efectiva en materia constitucional?",
    result: "La Sala Constitucional ha establecido en sentencia N° 708/2001 que la tutela judicial efectiva comprende...",
    tags: ["Sent. N° 708", "Sent. N° 1.315"],
  },
];

function AnimatedCard({ useCase, index, isInView }: { useCase: typeof useCases[0]; index: number; isInView: boolean }) {
  const [activated, setActivated] = useState(false);
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);

  const { displayed: typedQuery, isDone: queryDone } = useTypingAnimation(useCase.query, 30, activated);
  const { displayed: streamedResult, isDone: streamDone, isThinking } = useStreamingText(useCase.result, 4, 60, queryDone, 500);

  // Track when fully done to show tags
  useEffect(() => {
    if (streamDone && !doneRef.current) {
      doneRef.current = true;
      setDone(true);
    }
  }, [streamDone]);

  return (
    <div
      className={`bg-card/10 border border-primary-foreground/10 rounded-2xl p-6 backdrop-blur-sm transition-all stagger-item flex flex-col ${
        activated ? "ring-1 ring-primary/30" : "cursor-pointer hover:bg-card/15"
      }`}
      style={{ animationDelay: `${index * 150}ms` }}
      onClick={() => !activated && setActivated(true)}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
          <useCase.icon size={20} className="text-primary" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-semibold text-primary-foreground">{useCase.title}</h3>
          <p className="text-xs text-primary-foreground/60">{useCase.description}</p>
        </div>
      </div>

      {/* Query area — fixed min-height to prevent layout shift */}
      <div className="bg-primary-foreground/5 rounded-lg p-3 mb-3 min-h-[44px]">
        {activated ? (
          <p className="text-sm text-primary-foreground/90 italic">
            &ldquo;{typedQuery}{!queryDone && <span className="animate-pulse text-primary">|</span>}&rdquo;
          </p>
        ) : (
          <p className="text-sm text-primary-foreground/30 italic flex items-center gap-2">
            <span className="animate-pulse text-primary/60">|</span>
            Escribe tu consulta legal...
          </p>
        )}
      </div>

      {/* Response area — fixed min-height to prevent layout shift */}
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 min-h-[68px]">
        <div className="flex items-start gap-2">
          <Sparkles size={14} className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
          {activated ? (
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              {isThinking ? (
                <ThinkingDots />
              ) : (
                streamedResult || "\u00A0"
              )}
            </p>
          ) : (
            <div className="space-y-1.5 flex-1 py-0.5">
              <div className="h-2 bg-primary-foreground/8 rounded w-full" />
              <div className="h-2 bg-primary-foreground/8 rounded w-4/5" />
              <div className="h-2 bg-primary-foreground/6 rounded w-3/5" />
            </div>
          )}
        </div>
        {done && (
          <div className="flex gap-2 mt-2 animate-fade-in">
            {useCase.tags.map((tag, tagIndex) => (
              <span key={tagIndex} className="text-xs bg-primary/15 text-primary px-2 py-0.5 rounded">{tag}</span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom area — CTA after animation, click prompt before */}
      <div className="mt-3 min-h-[36px] flex items-center justify-center">
        {done ? (
          <a
            href="https://app.venley.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:brightness-110 transition-all no-underline animate-fade-in"
          >
            Ver respuesta completa — Regístrate gratis
            <ArrowRight size={14} />
          </a>
        ) : !activated ? (
          <div className="flex items-center justify-center gap-1.5">
            <MousePointerClick size={12} className="text-primary-foreground/40" />
            <p className="text-[10px] text-primary-foreground/40">Haz clic para ver la demostración</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function AIChatSection() {
  const { ref, isInView } = useInView(0.15);

  return (
    <section id="ai-chat" ref={ref} aria-labelledby="ai-chat-title" className="py-16 lg:py-24 bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 text-primary rounded-full text-micro font-medium mb-6">
            <Sparkles size={14} aria-hidden="true" />
            IA disponible
          </span>
          <h2 id="ai-chat-title" className="mb-4">Pregúntale al derecho venezolano.</h2>
          <p className="section-lead text-primary-foreground/80">
            Usa un Sistema de Inteligencia Artificial Legal especializado para acelerar investigación inicial.
          </p>
          <p className="text-xs text-primary-foreground/65 mt-3">
            Incluye referencias verificables cuando aplica. No sustituye criterio profesional ni validación jurídica independiente.
          </p>
        </div>

        <div className={`grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12 ${isInView ? "stagger-active" : ""}`}>
          {useCases.map((useCase, index) => (
            <AnimatedCard key={index} useCase={useCase} index={index} isInView={isInView} />
          ))}
        </div>

        <div className="text-center">
          <div className="space-y-3">
            <p className="text-sm text-primary-foreground/60">5 consultas de prueba incluidas. Uso ampliado según plan vigente.</p>
            <Button variant="hero" size="lg" asChild>
              <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="gap-2">
                Probar Asistente IA
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
