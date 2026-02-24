import { Button } from "@/components/ui/button";
import { Brain, SearchCheck, FileEdit, ShieldCheck, ArrowRight, Zap } from "lucide-react";
import { FourAgentsMockup } from "@/components/mockups/FeatureMockups";

const agents = [
  {
    name: "Analista",
    icon: Brain,
    tagline: "Encuadre jurídico del caso",
    description: "Convierte hechos del caso en mapa jurídico estructurado, detecta vacíos legales y reduce errores de estrategia temprana.",
  },
  {
    name: "Investigador",
    icon: SearchCheck,
    tagline: "Evidencia verificable",
    description: "Localiza jurisprudencia con citas literales, metadatos completos y trazabilidad verificable en cada referencia.",
  },
  {
    name: "Redactor",
    icon: FileEdit,
    tagline: "Escritos largos con soporte",
    description: "Construye demandas, contestaciones y apelaciones con verificación de soporte documental por párrafo.",
  },
  {
    name: "Revisor",
    icon: ShieldCheck,
    tagline: "Stress test adversarial",
    description: "Detecta fallas críticas antes de presentación simulando objeciones de juez y contraparte.",
  },
];

const workflowExamples = [
  {
    workflow: "Producción de demanda robusta",
    agents: "Analista → Investigador → Redactor → Revisor",
    outcome: "Flujo completo end-to-end reduce tiempo de 3 días a 4 horas con mayor calidad documental.",
    audience: "Firmas de abogados",
  },
  {
    workflow: "Investigación normativa con trazabilidad",
    agents: "Investigador + Revisor",
    outcome: "Evidencia verificable lista para compliance y auditoría interna.",
    audience: "Departamentos legales",
  },
  {
    workflow: "Blindaje de escrito antes de presentar",
    agents: "Redactor → Revisor → Redactor",
    outcome: "Bucle de mejora iterativa detecta inconsistencias y falta de soporte antes de tribunal.",
    audience: "Equipos con alto volumen",
  },
];

export function FourAgentsSection() {
  return (
    <section
      id="agentes-especializados"
      aria-labelledby="agents-title"
      className="py-16 lg:py-24 bg-background"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Intro */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase mb-4">
              <Zap size={14} aria-hidden="true" />
              Exclusivo Plan Corporativo
            </div>
            <h2 id="agents-title" className="text-foreground mb-4">
              4 Agentes Especializados de IA para producción de escritos legales
            </h2>
            <p className="section-lead text-muted-foreground max-w-2xl mx-auto">
              Workflows modulares desde diagnóstico inicial hasta entrega final con trazabilidad,
              verificación y control de calidad automatizado.
            </p>
          </div>

          {/* Grid de 4 agentes */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {agents.map((agent) => {
              const Icon = agent.icon;
              return (
                <article key={agent.name} className="surface-panel p-5">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{agent.name}</h3>
                  <p className="text-xs font-semibold text-primary mb-3 uppercase tracking-wide">
                    {agent.tagline}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {agent.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Workflow visual simple */}
          <div className="surface-panel p-6 mb-12">
            <div className="flex items-center gap-2 mb-4">
              <ArrowRight size={16} className="text-primary" aria-hidden="true" />
              <p className="text-sm font-semibold text-foreground">Workflow modular</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-6 text-center">
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
                <span className="px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium">
                  Analista
                </span>
                <ArrowRight size={16} className="text-muted-foreground" aria-hidden="true" />
                <span className="px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium">
                  Investigador
                </span>
                <ArrowRight size={16} className="text-muted-foreground" aria-hidden="true" />
                <span className="px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium">
                  Redactor
                </span>
                <ArrowRight size={16} className="text-muted-foreground" aria-hidden="true" />
                <span className="px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium">
                  Revisor
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Los agentes trabajan individualmente o en combinación según complejidad del caso (1, 2, 3 o 4 agentes).
              </p>
            </div>
          </div>

          {/* Workflow examples */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
              Ejemplos de workflows por caso de uso
            </h3>
            <div className="grid md:grid-cols-3 gap-5">
              {workflowExamples.map((example, index) => (
                <article key={index} className="surface-card p-5">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">
                    {example.audience}
                  </p>
                  <h4 className="text-base font-semibold text-foreground mb-3">
                    {example.workflow}
                  </h4>
                  <div className="bg-muted/30 rounded-lg p-3 mb-3">
                    <p className="text-xs font-mono text-muted-foreground">
                      {example.agents}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {example.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Mockup interactivo */}
          <div className="mb-12">
            <FourAgentsMockup />
          </div>

          {/* Inducción incluida + CTA */}
          <div className="surface-panel p-8 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Inducción incluida para sacar el máximo provecho
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Como parte del plan corporativo, incluimos capacitación personalizada para tu equipo
              sobre cómo usar los 4 agentes según tus casos de uso específicos. Aprende cuándo usar
              workflows de 1, 2, 3 o 4 agentes para maximizar velocidad, calidad y control de costos.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="mailto:contacto@venley.ai?subject=Solicitud de cotización empresarial - Agentes IA" className="gap-2 no-underline">
                Solicitar cotización
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </Button>
            <p className="text-xs text-muted-foreground mt-4">
              Respuesta personalizada en menos de 24 horas. Precio claro desde el primer contacto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
