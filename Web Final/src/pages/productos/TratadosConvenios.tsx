import { Globe2, MapPinned, ListChecks, Route } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { TratadosConveniosMockup } from "@/components/mockups/FeatureMockups";
import { CLAIMS_METRICS } from "@/lib/claims";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { ProductHero } from "@/components/sections/product/ProductHero";
import { MetricsGrid } from "@/components/sections/product/MetricsGrid";
import { FeatureCardsGrid } from "@/components/sections/product/FeatureCardsGrid";
import { AssetPair } from "@/components/sections/product/AssetPair";
import type { ProductHeroData, MetricCard, FeatureCard, AssetPlaceholder } from "@/types/productPages";

// Hero data
const heroData: ProductHeroData = {
  category: "Producto / Tratados y Convenios",
  title: "Tratados de Venezuela por país contraparte, en un flujo visual y navegable.",
  description: "Explora tratados bilaterales y multilaterales con mapa vectorial, guía interactiva y listado desplazable por país.",
  primaryCta: {
    label: "Probar módulo internacional",
    href: "https://app.venley.ai",
  },
  secondaryCta: {
    label: "Volver a Base de Datos",
    to: "/productos/base-de-datos",
  },
};

// Coverage bands metrics
const coverageBands: MetricCard[] = [
  {
    label: "Tratados y convenios",
    value: CLAIMS_METRICS.tratados.value,
    description: "Instrumentos bilaterales y multilaterales indexados.",
  },
  {
    label: "Países contraparte",
    value: CLAIMS_METRICS.paisesTratados.value,
    description: "Naciones con relaciones documentadas.",
  },
  {
    label: "Eje geopolítico",
    value: "Venezuela",
    description: "País de referencia para exploración.",
  },
];

// Pillars (using FeatureCard type)
const pillars: FeatureCard[] = [
  {
    title: "Mapa vectorial centrado en Venezuela",
    icon: MapPinned,
    description: "Visualización geopolítica para explorar tratados bilaterales y multilaterales por país contraparte.",
  },
  {
    title: "Listado navegable por país",
    icon: ListChecks,
    description: "Panel lateral desplazable para revisar instrumentos, acuerdos y convenios en orden.",
  },
  {
    title: "Rutas de investigación",
    icon: Route,
    description: "Conecta tratados con tu flujo de investigación jurídica sobre Venezuela.",
  },
];

// Asset placeholders
const assetPair: [AssetPlaceholder, AssetPlaceholder] = [
  {
    title: "Recorrido de 90 segundos: de Venezuela a EE. UU. y China",
    description: "Video de ventas mostrando zoom, selección de país y desplazamiento del panel lateral.",
    type: "video",
    dimensions: "1920x1080",
  },
  {
    title: "Captura de ficha de tratado con metadatos",
    description: "Componente visual para reforzar seriedad: nombre del instrumento, fecha, país y referencia de fuente.",
    type: "image",
    dimensions: "1600x900",
  },
];

export default function TratadosConvenios() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 lg:px-8 pt-24">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            { label: "Tratados y Convenios" },
          ]}
        />
      </div>
      <main id="main-content" className="flex-1 flex flex-col pb-16">
        {/* Hero Section */}
        <ProductHero data={heroData} />

        {/* Coverage Metrics */}
        <MetricsGrid
          metrics={coverageBands}
          title="Cobertura de tratados internacionales"
        />

        {/* UNIQUE: Interactive Mockup Section */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="surface-panel p-4 lg:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Globe2 size={17} className="text-primary" aria-hidden="true" />
                  <p className="text-sm font-semibold text-foreground">Vista guiada del módulo</p>
                </div>
                <TratadosConveniosMockup />
              </div>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <FeatureCardsGrid
          title="Características del sistema de tratados"
          subtitle="Mapa vectorial, navegación por país y conexión con investigación jurídica."
          features={pillars}
          columns={3}
          className="py-12 lg:py-16"
        />

        {/* Asset Showcases */}
        <AssetPair
          title="Tratados en acción"
          subtitle="Video recomendado y evidencia documental del módulo internacional."
          assets={assetPair}
          className="py-14 lg:py-16"
        />

        {/* Final CTA */}
        <TrustCtaBlock
          title="Más de 1000 tratados de Venezuela para investigar con respaldo"
          description="Navega acuerdos bilaterales y multilaterales por país contraparte, con mapa vectorial y referencias verificables."
          trustPoints={["1000+ tratados", "120+ países contraparte", "Venezuela como eje de consulta"]}
          primaryLabel="Probar módulo internacional"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Base de Datos"
          secondaryTo="/productos/base-de-datos"
          footnoteOwner="Base interna de Tratados de Venley"
        />
      </main>
      <Footer />
    </div>
  );
}
