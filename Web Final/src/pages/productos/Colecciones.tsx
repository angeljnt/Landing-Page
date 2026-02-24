import { FolderOpen, Users, ShieldCheck } from "lucide-react";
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
  category: "Producto / Colecciones",
  title: "Colecciones para convertir búsquedas en conocimiento reutilizable.",
  description: "Organiza evidencia por caso, cliente o tema para reutilizar trabajo y reducir retrabajo.",
  primaryCta: {
    label: "Empezar con Colecciones",
    href: "https://app.venley.ai",
  },
  secondaryCta: {
    label: "Ver Asistente IA",
    to: "/productos/chat-ia",
  },
};

// Outcomes metrics
const outcomes: MetricCard[] = [
  {
    label: "Retrabajo reducido",
    value: "Menor",
    description: "Menos duplicación de búsquedas entre miembros del equipo.",
  },
  {
    label: "Incorporación de nuevos miembros",
    value: "Más rápida",
    description: "Nuevos integrantes entienden casos activos con mayor claridad.",
  },
  {
    label: "Reutilización",
    value: "Más alta",
    description: "Mayor recuperación de evidencia en asuntos recurrentes.",
  },
];

// Pillars (using FeatureCard type)
const pillars: FeatureCard[] = [
  {
    title: "Estructura por caso o cliente",
    icon: FolderOpen,
    description: "Agrupa evidencia y criterios por asunto para recuperar contexto sin fricción.",
  },
  {
    title: "Colaboración entre roles",
    icon: Users,
    description: "Comparte colecciones con equipos de litigio, cumplimiento o academia según necesidad.",
  },
  {
    title: "Rigor documental",
    icon: ShieldCheck,
    description: "Mantén consistencia documental y evita pérdida de conocimiento institucional.",
  },
];

// Asset placeholders
const assetPair: [AssetPlaceholder, AssetPlaceholder] = [
  {
    title: "Video de organización por colecciones",
    description: "Mostrar creación, etiquetado, compartición y reaprovechamiento de criterios por equipo.",
    type: "video",
    dimensions: "1920x1080",
  },
  {
    title: "Captura de tablero de colecciones por área",
    description: "Visual profesional para evidenciar estructura, orden y gobernanza del trabajo jurídico.",
    type: "image",
    dimensions: "1600x900",
  },
];

export default function Colecciones() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 lg:px-8 pt-24">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            { label: "Colecciones" },
          ]}
        />
      </div>
      <main id="main-content" className="flex-1 flex flex-col pb-16">
        {/* Hero Section */}
        <ProductHero data={heroData} />

        {/* Outcomes Metrics */}
        <MetricsGrid
          metrics={outcomes}
          title="Impacto en eficiencia del equipo"
        />

        {/* Pillars */}
        <FeatureCardsGrid
          title="Principios organizacionales"
          subtitle="Estructura, colaboración y rigor documental para equipos legales."
          features={pillars}
          columns={3}
          className="py-12 lg:py-16"
        />

        {/* Asset Showcases */}
        <AssetPair
          title="Colecciones en acción"
          subtitle="Video recomendado y prueba de uso para evidenciar organización profesional."
          assets={assetPair}
          className="py-14 lg:py-16"
        />

        {/* Final CTA */}
        <TrustCtaBlock
          title="Colecciones acelera el ejercicio profesional con orden y respaldo documental"
          description="Centraliza el trabajo jurídico de tu equipo para responder más rápido, con más consistencia y menos retrabajo."
          trustPoints={["Evidencia verificable", "Reutilización por caso y cliente", "Memoria jurídica institucional"]}
          primaryLabel="Empezar con Colecciones"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Asistente IA"
          secondaryTo="/productos/chat-ia"
          footnoteOwner="Métricas internas de uso de Colecciones"
        />
      </main>
      <Footer />
    </div>
  );
}
