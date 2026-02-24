import { Scale, FileText, ScrollText, Search, ShieldCheck, Clock3 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { ProductHero } from "@/components/sections/product/ProductHero";
import { MetricsGrid } from "@/components/sections/product/MetricsGrid";
import { FeatureCardsGrid } from "@/components/sections/product/FeatureCardsGrid";
import { AssetPair } from "@/components/sections/product/AssetPair";
import type { ProductHeroData, MetricCard, FeatureCard, AssetPlaceholder } from "@/types/productPages";

// Hero data
const heroData: ProductHeroData = {
  category: "Producto / Base de Datos",
  title: "Base de datos legal para investigar más rápido y citar con respaldo.",
  description: "Este módulo integra jurisprudencia, normativa y gacetas para reducir tiempo de búsqueda y mejorar calidad de análisis.",
  primaryCta: {
    label: "Probar búsqueda jurídica",
    href: "https://app.venley.ai",
  },
  secondaryCta: {
    label: "Ver Tratados y Convenios",
    to: "/productos/tratados-convenios",
  },
};

// Coverage metrics
const coverageMetrics: MetricCard[] = [
  {
    label: "Cobertura documental",
    value: "282k+",
    description: "Registros estructurados para consulta rápida.",
  },
  {
    label: "Tiempo de puesta en contexto",
    value: "< 30 seg",
    description: "Desde búsqueda inicial hasta primera lectura útil.",
  },
  {
    label: "Trazabilidad",
    value: "Fuente primaria",
    description: "Validación explícita por documento consultado.",
  },
];

// Database modules/layers
const modules: FeatureCard[] = [
  {
    title: "Sentencias TSJ",
    icon: Scale,
    dataPoint: "258k+ decisiones indexadas",
    description: "Búsqueda por sala, ponente, expediente, fecha y materia.",
  },
  {
    title: "Gacetas Oficiales",
    icon: FileText,
    dataPoint: "6k+ gacetas trazables",
    description: "Consulta normativa oficial con fecha, número y referencia verificable.",
  },
  {
    title: "Actos Jurídicos",
    icon: ScrollText,
    dataPoint: "18k+ actos normalizados",
    description: "Leyes, decretos y resoluciones en formato útil para análisis comparado.",
  },
];

// Workflow steps
const workflow: FeatureCard[] = [
  {
    title: "Localizar",
    icon: Search,
    description: "Define criterios y ejecuta una búsqueda estructurada por fuente o materia.",
  },
  {
    title: "Verificar",
    icon: ShieldCheck,
    description: "Confirma metadatos, referencia documental y vigencia.",
  },
  {
    title: "Resolver",
    icon: Clock3,
    description: "Prepara argumentos con menos fricción y más trazabilidad.",
  },
];

// Asset placeholders
const assetPair: [AssetPlaceholder, AssetPlaceholder] = [
  {
    title: "Video de flujo de búsqueda en base de datos legal",
    description: "Recorrido de 45-60 segundos: criterio inicial, filtros, validación de fuente y exportación.",
    type: "video",
    dimensions: "1920x1080",
  },
  {
    title: "Captura comparativa: búsqueda tradicional frente a Venley",
    description: "Visual para reforzar reducción de tiempo y aumento de precisión en casos repetitivos.",
    type: "image",
    dimensions: "1600x900",
  },
];

export default function BaseJuridica() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 lg:px-8 pt-24">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            { label: "Base de Datos" },
          ]}
        />
      </div>
      <main id="main-content" className="flex-1 flex flex-col pb-16">
        {/* Hero Section */}
        <ProductHero data={heroData} />

        {/* Coverage Metrics */}
        <MetricsGrid
          metrics={coverageMetrics}
          title="Indicadores clave de cobertura"
        />

        {/* Database Layers/Modules */}
        <FeatureCardsGrid
          title="Capas de la base de datos legal"
          subtitle="Jurisprudencia, normativa y gacetas en un solo sistema integrado."
          features={modules}
          columns={3}
          className="py-12 lg:py-16"
        />

        {/* Asset Showcases */}
        <AssetPair
          title="Base de datos en acción"
          subtitle="Video principal y comparativa para evidenciar velocidad y precisión."
          assets={assetPair}
          className="py-14 lg:py-16"
        />

        {/* Workflow Steps */}
        <FeatureCardsGrid
          title="Valor inmediato al investigar"
          subtitle="Localiza, verifica y resuelve con menos fricción y más trazabilidad."
          features={workflow}
          columns={3}
          className="py-12 lg:py-16 bg-background-alt"
        />

        {/* Final CTA */}
        <TrustCtaBlock
          title="Base de Datos para investigar más rápido con fuentes verificables"
          description="Accede a sentencias, gacetas y actos jurídicos en un solo lugar para fundamentar mejor cada decisión."
          trustPoints={["258k+ sentencias del TSJ", "6k+ gacetas oficiales", "18k+ actos jurídicos"]}
          primaryLabel="Probar búsqueda jurídica"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Tratados y Convenios"
          secondaryTo="/productos/tratados-convenios"
          footnoteOwner="Tablero interno de cobertura Venley"
        />
      </main>
      <Footer />
    </div>
  );
}
