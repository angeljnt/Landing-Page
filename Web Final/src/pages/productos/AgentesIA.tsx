import { Link } from "react-router-dom";
import { ArrowRight, Brain, SearchCheck, FileEdit, ShieldCheck, Zap, Briefcase, GraduationCap, Building } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { Button } from "@/components/ui/button";
import { FourAgentsMockup } from "@/components/mockups/FeatureMockups";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { UseCasesPanel } from "@/components/sections/product/UseCasesPanel";
import { FeatureCardsGrid } from "@/components/sections/product/FeatureCardsGrid";
import type { UseCaseCard, FeatureCard } from "@/types/productPages";

// The 4 AI agents (using FeatureCard type)
const agents: FeatureCard[] = [
  {
    title: "Analista",
    icon: Brain,
    dataPoint: "Encuadre jurídico del caso",
    description: "Convierte hechos del caso en mapa jurídico estructurado, detecta vacíos legales y reduce errores de estrategia temprana.",
  },
  {
    title: "Investigador",
    icon: SearchCheck,
    dataPoint: "Evidencia verificable",
    description: "Localiza jurisprudencia con citas literales, metadatos completos y trazabilidad verificable en cada referencia.",
  },
  {
    title: "Redactor",
    icon: FileEdit,
    dataPoint: "Escritos largos con soporte",
    description: "Construye demandas, contestaciones y apelaciones con verificación de soporte documental por párrafo.",
  },
  {
    title: "Revisor",
    icon: ShieldCheck,
    dataPoint: "Stress test adversarial",
    description: "Detecta fallas críticas antes de presentación simulando objeciones de juez y contraparte.",
  },
];

// Workflow examples (keep as-is, unique structure)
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

// Use cases (using UseCaseCard type)
const useCases: UseCaseCard[] = [
  {
    icon: Briefcase,
    audience: "Firmas de Abogados",
    description: "Producción de escritos largos con trazabilidad completa desde hechos hasta revisión final.",
  },
  {
    icon: Building,
    audience: "Departamentos Legales",
    description: "Investigación normativa con verificación para compliance y auditoría corporativa.",
  },
  {
    icon: GraduationCap,
    audience: "Equipos con Alto Volumen",
    description: "Estandarización de calidad documental con workflows adaptados por complejidad de caso.",
  },
];

export default function AgentesIA() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 lg:px-8 pt-24">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            { label: "Agentes IA" },
          ]}
        />
      </div>
      <main id="main-content" className="flex-1 pb-16 page-main">
        {/* Hero Section con Demo Interactiva */}
        <section className="container mx-auto px-4 lg:px-8 mb-16">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase mb-3">
                <Zap size={14} aria-hidden="true" />
                Exclusivo Plan Corporativo
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                4 Agentes Especializados de IA para producción de escritos legales
              </h1>
              <p className="text-lead text-muted-foreground mb-8 max-w-3xl mx-auto">
                Workflows modulares desde diagnóstico inicial hasta entrega final con trazabilidad,
                verificación y control de calidad automatizado.
              </p>
            </div>

            {/* Demo Interactivo */}
            <div className="mb-8">
              <FourAgentsMockup />
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="hero" size="lg" asChild>
                <a href="mailto:contacto@venley.ai?subject=Solicitud de cotización - Agentes IA" className="no-underline gap-2">
                  Solicitar cotización
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/precio">Ver planes corporativos</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <UseCasesPanel
          title="¿Para quién son los agentes especializados?"
          subtitle="Organizaciones que producen escritos legales con alto volumen, complejidad o requerimientos de trazabilidad."
          cases={useCases}
          className="mt-12 lg:mt-14"
        />

        {/* The 4 Agents */}
        <FeatureCardsGrid
          title="Los 4 agentes especializados"
          features={agents}
          columns={4}
          className="py-12 lg:py-16"
        />

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6 mb-8">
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
        </section>


        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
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
        </section>

        <TrustCtaBlock
          title="Sistema multi-agente exclusivo para equipos corporativos"
          description="Workflows modulares desde diagnóstico hasta entrega final con trazabilidad completa, verificación y control de calidad automatizado."
          trustPoints={["4 agentes especializados", "Workflows configurables", "Inducción incluida"]}
          secondaryLabel="Ver planes corporativos"
          secondaryTo="/precio"
          footnoteOwner="Sistema Multi-Agente de Venley"
        />
      </main>
      <Footer />
    </div>
  );
}
