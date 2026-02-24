import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Scale,
  FileText,
  ScrollText,
  SlidersHorizontal,
  FolderOpen,
  Globe2,
  Laptop,
  FlaskConical,
  Smartphone,
  Sparkles,
  Search,
  Zap,
  QrCode,
  ArrowLeftRight,
  FileEdit,
  Bell,
  Mail,
  FileBarChart,
} from "lucide-react";
import type { FeatureKey } from "@/components/sections/FeaturePillsBar";
import type { LucideIcon } from "lucide-react";
import type { ProductVariant } from "@/pages/Index";
import {
  SentenciasMockup,
  GacetasMockup,
  ActosMockup,
  BuscadorAvanzadoMockup,
  AIChatMockup,
  ColeccionesMockup,
  TratadosConveniosMockup,
} from "@/components/mockups/FeatureMockups";
import {
  ReferenciasCruzadasMockup,
  EvolucionNormativaMockup,
  AlertasBusquedaMockup,
  NewsletterLegalMockup,
} from "@/components/mockups/VenleyIDMockups";
import { FourAgentsMockup } from "@/components/mockups/FourAgentsFlow";
import {
  BaseCompletaMockup,
  ColeccionesSincronizadasMockup,
  ComparteColaboraMockup,
} from "@/components/mockups/VenleyMovilMockups";
import { CLAIMS_METRICS } from "@/lib/claims";

/* =========================================================
   HERO SECTION — Multi-Product with Dynamic Content

   Products: Web | I+D | Móvil
   Each product has its own:
   - Title & subtitle
   - Feature pills (7 for Web, 6 for I+D, 3 for Móvil)
   - Feature mockups
   - CTAs (primary + secondary)
   ========================================================= */

// Feature keys per product
type VenleyIDFeatureKey =
  | "referencias-cruzadas"
  | "evolucion-normativa"
  | "agentes-especializados"
  | "alertas-busqueda"
  | "newsletter-legal"
  | "tratados-convenios";

type VenleyMovilFeatureKey = "base-completa" | "colecciones-sincronizadas" | "comparte-colabora";

type AllFeatureKeys = FeatureKey | VenleyIDFeatureKey | VenleyMovilFeatureKey;

interface FeatureTab {
  key: AllFeatureKeys;
  label: string;
  icon: LucideIcon;
  subtitle: string;
}

// Feature tabs for Web (6 features)
const webFeatureTabs: FeatureTab[] = [
  { key: "sentencias", label: "Sentencias", icon: Scale, subtitle: "Encuentra criterios del TSJ por sala, fecha, expediente y materia." },
  { key: "gacetas", label: "Gacetas", icon: FileText, subtitle: "Consulta normativa publicada con trazabilidad documental." },
  { key: "actos", label: "Actos", icon: ScrollText, subtitle: "Leyes, decretos y resoluciones en un flujo de búsqueda único." },
  { key: "busqueda-avanzada", label: "Búsqueda Avanzada", icon: SlidersHorizontal, subtitle: "Combina filtros por campo, operador y valor para reducir ruido." },
  { key: "ai-chat", label: "Asistente IA", icon: Sparkles, subtitle: "Respuestas legales en segundos, con respaldo documental verificable." },
  { key: "colecciones", label: "Colecciones", icon: FolderOpen, subtitle: "Guarda y reutiliza hallazgos por caso, cliente o equipo." },
];

// Feature tabs for I+D (6 features)
const idFeatureTabs: FeatureTab[] = [
  {
    key: "referencias-cruzadas",
    label: "Referencias Cruzadas",
    icon: ArrowLeftRight,
    subtitle: "En cada sentencia ves qué artículos cita. En cada artículo ves qué sentencias lo citan.",
  },
  {
    key: "evolucion-normativa",
    label: "Evolución Normativa",
    icon: FileText,
    subtitle: "Cada artículo muestra derogaciones, reformas y jurisprudencia vinculada automáticamente.",
  },
  {
    key: "agentes-especializados",
    label: "Agentes Especializados",
    icon: FileEdit,
    subtitle: "4 agentes de IA especializados para producción de escritos legales: Analista, Investigador, Redactor y Revisor.",
  },
  {
    key: "alertas-busqueda",
    label: "Alertas por Búsqueda",
    icon: Bell,
    subtitle: "Guarda cualquier búsqueda y recibe alertas automáticas cuando aparezcan nuevos resultados.",
  },
  {
    key: "newsletter-legal",
    label: "Newsletter Legal",
    icon: Mail,
    subtitle: "Resumen curado semanal para abogados y estudiantes.",
  },
  {
    key: "tratados-convenios",
    label: "Tratados y Convenios",
    icon: Globe2,
    subtitle: `Más de ${CLAIMS_METRICS.tratados.value} tratados de Venezuela en ${CLAIMS_METRICS.paisesTratados.value} países contraparte.`,
  },
];

// Feature tabs for Móvil (3 features)
const movilFeatureTabs: FeatureTab[] = [
  {
    key: "base-completa",
    label: "Base de Datos Completa",
    icon: Search,
    subtitle: "Accede a sentencias, gacetas y actos desde tu móvil. La misma base de datos de la versión web.",
  },
  {
    key: "colecciones-sincronizadas",
    label: "Colecciones Sincronizadas",
    icon: FolderOpen,
    subtitle: "Guarda búsquedas en tu móvil y accédelas luego en web. Todo sincronizado.",
  },
  {
    key: "comparte-colabora",
    label: "Comparte y Colabora",
    icon: QrCode,
    subtitle: "Genera código QR para compartir colecciones. Tu equipo escanea y recibe todo al instante.",
  },
];

interface HeroSectionProps {
  activeProduct: ProductVariant;
  onProductChange: (product: ProductVariant) => void;
  activeFeature: AllFeatureKeys;
  onFeatureChange: (feature: AllFeatureKeys) => void;
}

export function HeroSection({ activeProduct, onProductChange, activeFeature, onFeatureChange }: HeroSectionProps) {
  const tabsRef = useRef<HTMLDivElement>(null);

  // Get current feature tabs based on active product
  const getCurrentFeatureTabs = (): FeatureTab[] => {
    switch (activeProduct) {
      case "web":
        return webFeatureTabs;
      case "id":
        return idFeatureTabs;
      case "movil":
        return movilFeatureTabs;
    }
  };

  const featureTabs = getCurrentFeatureTabs();

  // Handler for product change with feature reset
  const handleProductChange = (product: ProductVariant) => {
    onProductChange(product);
    const defaultFeatures: Record<ProductVariant, AllFeatureKeys> = {
      web: "sentencias",
      id: "referencias-cruzadas",
      movil: "base-completa",
    };
    onFeatureChange(defaultFeatures[product]);
  };

  // Feature visuals mapping
  const featureVisuals: Record<AllFeatureKeys, React.ReactNode> = {
    // Web features
    sentencias: <SentenciasMockup />,
    gacetas: <GacetasMockup />,
    actos: <ActosMockup />,
    "busqueda-avanzada": <BuscadorAvanzadoMockup />,
    "ai-chat": <AIChatMockup />,
    colecciones: <ColeccionesMockup />,
    // I+D features
    "referencias-cruzadas": <ReferenciasCruzadasMockup />,
    "evolucion-normativa": <EvolucionNormativaMockup />,
    "agentes-especializados": <FourAgentsMockup />,
    "alertas-busqueda": <AlertasBusquedaMockup />,
    "newsletter-legal": <NewsletterLegalMockup />,
    "tratados-convenios": <TratadosConveniosMockup />,
    // Móvil features
    "base-completa": <BaseCompletaMockup />,
    "colecciones-sincronizadas": <ColeccionesSincronizadasMockup />,
    "comparte-colabora": <ComparteColaboraMockup />,
  };

  const activeTab = featureTabs.find((t) => t.key === activeFeature)!;

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % featureTabs.length;
    if (e.key === "ArrowLeft") nextIndex = (index - 1 + featureTabs.length) % featureTabs.length;
    if (e.key === "Home") nextIndex = 0;
    if (e.key === "End") nextIndex = featureTabs.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      onFeatureChange(featureTabs[nextIndex].key);
      if (tabsRef.current) {
        const nextButton = tabsRef.current.children[nextIndex] as HTMLButtonElement;
        nextButton?.focus();
        nextButton?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }
  };

  // Product-specific content
  const productContent = {
    web: {
      title: (
        <>
          <span className="block">Todo el derecho venezolano</span>
          <span className="block">en un solo lugar.</span>
        </>
      ),
      subtitle: "La base de datos más completa. Las respuestas más rápidas.",
      secondaryCta: { label: "Ver producto completo", to: "/productos" },
      pillsLayout: "inline-flex flex-wrap gap-x-2.5 gap-y-2",
    },
    id: {
      title: (
        <>
          <span className="block">Avanzamos tecnología e investigación</span>
          <span className="block">legal en paralelo</span>
        </>
      ),
      subtitle: "Productos únicos construidos sobre data propietaria que ningún competidor en Venezuela ofrece.",
      secondaryCta: { label: "Ver Venley I+D completo", to: "/venley-id" },
      pillsLayout: "grid grid-cols-2 gap-2",
    },
    movil: {
      title: (
        <>
          <span className="block">Búsqueda legal desde tu teléfono.</span>
          <span className="block">Gratis y sin límites.</span>
        </>
      ),
      subtitle: "App iOS disponible ahora. Descarga gratis y accede a sentencias, gacetas y actos desde cualquier lugar.",
      secondaryCta: { label: "Conoce más sobre Venley Móvil", to: "/venley-movil" },
      pillsLayout: "flex flex-col gap-2",
    },
  };

  const currentContent = productContent[activeProduct];

  return (
    <section id="producto" className="relative pt-20 lg:pt-24 pb-4 lg:pb-6 hero-bg overflow-hidden border-b border-border-subtle">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy + Feature Pills */}
          <div className="max-w-xl order-1">
            {/* Product Switcher */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => handleProductChange("web")}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all ${
                  activeProduct === "web"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-card border border-border hover:bg-secondary"
                }`}
              >
                <Laptop size={14} aria-hidden="true" />
                <span className="text-xs font-semibold">Web</span>
              </button>
              <button
                onClick={() => handleProductChange("id")}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all ${
                  activeProduct === "id"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-card border border-border hover:bg-secondary"
                }`}
              >
                <FlaskConical size={14} aria-hidden="true" />
                <span className="text-xs font-semibold">I+D</span>
              </button>
              <button
                onClick={() => handleProductChange("movil")}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all ${
                  activeProduct === "movil"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-card border border-border hover:bg-secondary"
                }`}
              >
                <Smartphone size={14} aria-hidden="true" />
                <span className="text-xs font-semibold">Móvil</span>
              </button>
            </div>

            {/* Aspirational headline */}
            <h1 key={`title-${activeProduct}`} className="text-foreground mb-4 text-balance animate-fade-in min-h-[120px]">
              {currentContent.title}
            </h1>
            <p key={`subtitle-${activeProduct}`} className="text-lead text-muted-foreground mb-6 animate-fade-in min-h-[56px]">
              {currentContent.subtitle}
            </p>

            {/* Feature pills as navigation */}
            <div className="mb-8 min-h-[180px]">
              <div
                key={`pills-${activeProduct}`}
                ref={tabsRef}
                role="tablist"
                aria-label="Funcionalidades del producto"
                className={currentContent.pillsLayout}
              >
                {featureTabs.map((tab, index) => (
                  <button
                    key={tab.key}
                    role="tab"
                    aria-selected={activeFeature === tab.key}
                    tabIndex={activeFeature === tab.key ? 0 : -1}
                    onClick={() => onFeatureChange(tab.key)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`
                      flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium
                      transition-all duration-200 cursor-pointer
                      ${
                        activeFeature === tab.key
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-card text-foreground/70 hover:text-foreground hover:bg-card/90 border border-border shadow-sm hover:shadow-md"
                      }
                    `}
                  >
                    <tab.icon size={15} aria-hidden="true" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            {activeProduct === "movil" ? (
              // Móvil: App Store badges + secondary CTA
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://apps.apple.com/ve/app/venley/id6740057163"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-black text-white rounded-lg px-4 py-2.5 hover:bg-black/90 transition-colors no-underline"
                  >
                    <div className="flex items-center gap-2.5">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                      <div className="text-left">
                        <div className="text-[10px] leading-none mb-0.5">Descargar en</div>
                        <div className="text-sm font-semibold leading-tight">App Store</div>
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://play.google.com/store/apps/details?id=com.venley.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-black text-white rounded-lg px-4 py-2.5 hover:bg-black/90 transition-colors no-underline"
                  >
                    <div className="flex items-center gap-2.5">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                      </svg>
                      <div className="text-left">
                        <div className="text-[10px] leading-none mb-0.5">Descargar en</div>
                        <div className="text-sm font-semibold leading-tight">Google Play</div>
                      </div>
                    </div>
                  </a>
                </div>

                <Link
                  to={currentContent.secondaryCta.to}
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  {currentContent.secondaryCta.label}
                </Link>
              </div>
            ) : (
              // Web & I+D: Standard button CTA
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Button variant="hero" size="xl" className="min-h-[52px]" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="gap-2 no-underline">
                    Empieza gratis
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </Button>
                <Link
                  to={currentContent.secondaryCta.to}
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-colors sm:self-center"
                >
                  {currentContent.secondaryCta.label}
                </Link>
              </div>
            )}
          </div>

          {/* Right: Product Showcase */}
          <div className="lg:pl-4 order-2">
            {/* Product showcase with subtle glow effect */}
            <div className="relative min-h-[500px]">
              {/* Glow background */}
              <div className="absolute -inset-3 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-3xl blur-xl" aria-hidden="true" />

              {/* Mockup container with fade transition */}
              <div
                key={activeFeature}
                className={`relative animate-fade-in min-h-[400px] ${
                  activeProduct !== "web" ? "max-w-[500px] mx-auto" : ""
                }`}
              >
                {featureVisuals[activeFeature]}
              </div>

              {/* Feature subtitle below mockup */}
              <p key={`subtitle-${activeFeature}`} className="text-sm text-muted-foreground text-center mt-3 animate-fade-in min-h-[48px]">
                {activeTab.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
