import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical, ArrowLeftRight, FileText, FileEdit, Bell, Mail, Globe2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import {
  ReferenciasCruzadasMockup,
  EvolucionNormativaMockup,
  AlertasBusquedaMockup,
  NewsletterLegalMockup,
} from "@/components/mockups/VenleyIDMockups";
import { TratadosConveniosMockup } from "@/components/mockups/FeatureMockups";
import { FourAgentsMockup } from "@/components/mockups/FourAgentsFlow";
import { CLAIMS_METRICS } from "@/lib/claims";

export type VenleyIDFeatureKey =
  | "referencias-cruzadas"
  | "evolucion-normativa"
  | "agentes-especializados"
  | "alertas-busqueda"
  | "newsletter-legal"
  | "tratados-convenios";

interface FeatureTab {
  key: VenleyIDFeatureKey;
  label: string;
  icon: LucideIcon;
  subtitle: string;
  benefit: string;
}

const featureTabs: FeatureTab[] = [
  {
    key: "referencias-cruzadas",
    label: "Referencias Cruzadas",
    icon: ArrowLeftRight,
    subtitle: "En cada sentencia ves qué artículos cita. En cada artículo ves qué sentencias lo citan.",
    benefit: "Navegación contextual bidireccional única en Venezuela",
  },
  {
    key: "evolucion-normativa",
    label: "Evolución Normativa",
    icon: FileText,
    subtitle: "Cada artículo muestra derogaciones, reformas y jurisprudencia vinculada automáticamente.",
    benefit: "Trazabilidad completa de vigencia y reformas",
  },
  {
    key: "agentes-especializados",
    label: "Agentes Especializados",
    icon: FileEdit,
    subtitle: "4 agentes de IA especializados para producción de escritos legales: Analista, Investigador, Redactor y Revisor.",
    benefit: "Workflow completo end-to-end con verificación",
  },
  {
    key: "alertas-busqueda",
    label: "Alertas por Búsqueda",
    icon: Bell,
    subtitle: "Guarda cualquier búsqueda y recibe alertas automáticas cuando aparezcan nuevos resultados.",
    benefit: "Monitoreo proactivo personalizado",
  },
  {
    key: "newsletter-legal",
    label: "Newsletter Legal",
    icon: Mail,
    subtitle: "Resumen curado semanal para abogados y estudiantes.",
    benefit: "Contenido seleccionado por equipo Venley",
  },
  {
    key: "tratados-convenios",
    label: "Tratados y Convenios",
    icon: Globe2,
    subtitle: `Más de ${CLAIMS_METRICS.tratados.value} tratados de Venezuela en ${CLAIMS_METRICS.paisesTratados.value} países contraparte.`,
    benefit: "Data relacional única de tratados bilaterales",
  },
];

export default function VenleyID() {
  const [activeFeature, setActiveFeature] = useState<VenleyIDFeatureKey>("referencias-cruzadas");

  const featureVisuals: Record<VenleyIDFeatureKey, React.ReactNode> = {
    "referencias-cruzadas": <ReferenciasCruzadasMockup />,
    "evolucion-normativa": <EvolucionNormativaMockup />,
    "agentes-especializados": <FourAgentsMockup />,
    "alertas-busqueda": <AlertasBusquedaMockup />,
    "newsletter-legal": <NewsletterLegalMockup />,
    "tratados-convenios": <TratadosConveniosMockup />,
  };

  const activeTab = featureTabs.find((t) => t.key === activeFeature)!;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1">
        {/* HERO SECTION con Feature Pills */}
        <section className="relative pt-20 lg:pt-24 pb-12 lg:pb-16 hero-bg border-b border-border-subtle">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute -bottom-1/2 -left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Copy + Feature Pills */}
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 text-micro font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full mb-6 tracking-wide">
                  <FlaskConical size={14} aria-hidden="true" />
                  Venley I+D
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
                  Avanzamos tecnología e investigación legal en paralelo
                </h1>
                <p className="text-lead text-muted-foreground mb-8">
                  Te ayudamos a generar conocimiento con más conocimiento y tecnología. Productos derivados de data propietaria que ningún competidor en Venezuela ofrece.
                </p>

                {/* Feature Pills */}
                <div className="mb-8">
                  <div
                    role="tablist"
                    aria-label="Productos de Venley I+D"
                    className="grid grid-cols-2 gap-2"
                  >
                    {featureTabs.map((tab) => (
                      <button
                        key={tab.key}
                        role="tab"
                        aria-selected={activeFeature === tab.key}
                        onClick={() => setActiveFeature(tab.key)}
                        className={`
                          flex items-center gap-2 px-3 py-2.5 rounded-lg text-[13px] font-medium text-left
                          transition-all duration-200 cursor-pointer
                          ${
                            activeFeature === tab.key
                              ? "bg-primary text-primary-foreground shadow-md"
                              : "bg-card text-foreground/70 hover:text-foreground hover:bg-card/90 border border-border shadow-sm hover:shadow-md"
                          }
                        `}
                      >
                        <tab.icon size={15} aria-hidden="true" className="flex-shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3">
                  <Button variant="hero" asChild>
                    <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                      Probar Venley I+D
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/precio">Ver planes</Link>
                  </Button>
                </div>
              </div>

              {/* Right: Mockup Showcase */}
              <div className="lg:pl-4">
                <div className="relative">
                  {/* Glow background */}
                  <div className="absolute -inset-3 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-3xl blur-xl" aria-hidden="true" />

                  {/* Mockup container */}
                  <div key={activeFeature} className="relative animate-fade-in">
                    {featureVisuals[activeFeature]}
                  </div>

                  {/* Feature subtitle */}
                  <p key={`subtitle-${activeFeature}`} className="text-sm text-muted-foreground text-center mt-3 animate-fade-in">
                    {activeTab.subtitle}
                  </p>
                  <p key={`benefit-${activeFeature}`} className="text-xs font-medium text-primary text-center mt-1 animate-fade-in">
                    {activeTab.benefit}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DIFERENCIACIÓN */}
        <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto">
            <div className="surface-panel p-8 lg:p-10">
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 text-center">
                ¿Por qué son únicos estos productos?
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                    <FlaskConical size={20} aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Moat defendible</h3>
                  <p className="text-sm text-muted-foreground">
                    Construidos sobre data propietaria que tomó años capturar y normalizar.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                    <ArrowLeftRight size={20} aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Data propietaria</h3>
                  <p className="text-sm text-muted-foreground">
                    Relaciones, hipervínculos y enriquecimiento que no existen en ninguna otra plataforma.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                    <FileBarChart size={20} aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Ventaja acumulativa</h3>
                  <p className="text-sm text-muted-foreground">
                    Cada documento nuevo fortalece el grafo. Competir se vuelve más difícil con el tiempo.
                  </p>
                </div>
              </div>
              <div className="mt-8 p-4 bg-secondary/30 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground text-center">
                  <strong className="text-foreground">Comparación:</strong> Como Bloomberg Terminal construyó su moat sobre data financiera propietaria, Venley construye el suyo sobre investigación legal estructurada.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ACCESO */}
        <section className="container mx-auto px-4 lg:px-8 pb-16 lg:pb-24">
          <div className="max-w-4xl mx-auto">
            <div className="surface-panel p-8 lg:p-10 text-center">
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                Incluido en planes Corporativos
              </h2>
              <p className="text-lead text-muted-foreground mb-6">
                Venley I+D está incluido en todos los planes Corporativos: Abogado en Libre Ejercicio, Firmas de Abogados y Departamentos Legales.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="hero" asChild>
                  <Link to="/precio#corporativo" className="gap-2">
                    Ver planes Corporativos
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:contacto@venley.ai">Solicitar cotización</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <TrustCtaBlock
          title="Productos únicos construidos sobre data propietaria"
          description="Citador Bidireccional, Código Comentado Vivo, Generador de Escritos con IA y más. Solo en Venley."
          trustPoints={["Moat defendible", "Data propietaria", "Ventaja acumulativa"]}
          primaryLabel="Probar Venley I+D"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver producto completo"
          secondaryTo="/productos"
          footnoteOwner="Venley I+D"
        />
      </main>
      <Footer />
    </div>
  );
}
