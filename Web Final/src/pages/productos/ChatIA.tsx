import { Quote, FileSearch, Gauge } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { ProductHero } from "@/components/sections/product/ProductHero";
import { FeatureCardsGrid } from "@/components/sections/product/FeatureCardsGrid";
import { AssetPair } from "@/components/sections/product/AssetPair";
import type { ProductHeroData, FeatureCard, AssetPlaceholder } from "@/types/productPages";

// Hero data
const heroData: ProductHeroData = {
  category: "Producto / Asistente IA",
  title: "Sistema de Inteligencia Artificial Legal especializado para acelerar investigación.",
  description: "Diseñado para equipos que necesitan velocidad con control: respuesta contextual, trazabilidad y validación.",
  primaryCta: {
    label: "Probar Asistente IA",
    href: "https://app.venley.ai",
  },
  secondaryCta: {
    label: "Ver Colecciones",
    to: "/productos/colecciones",
  },
};

// Trust pillars (using FeatureCard type)
const trustPillars: FeatureCard[] = [
  {
    title: "Respuesta con fuente",
    icon: Quote,
    description: "La respuesta prioriza trazabilidad documental para facilitar verificación.",
  },
  {
    title: "Verificación inmediata",
    icon: FileSearch,
    description: "Puedes validar en segundos la referencia usada por el asistente.",
  },
  {
    title: "IA legal especializada",
    icon: Gauge,
    description: "Acelera tareas repetitivas sin reemplazar criterio profesional.",
  },
];

// Asset placeholders
const assetPair: [AssetPlaceholder, AssetPlaceholder] = [
  {
    title: "Video: consulta compleja y validación de citas",
    description: "Recorrido completo: desde el ingreso a la cuenta hasta respuesta con referencias y validación documental en pantalla.",
    type: "video",
    dimensions: "1920x1080",
  },
  {
    title: "Captura de respuesta IA con bloque de fuentes",
    description: "Visual clave para ventas: mostrar cómo la IA cita y no responde en abstracto.",
    type: "image",
    dimensions: "1600x900",
  },
];

export default function ChatIA() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 lg:px-8 pt-24">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            { label: "Chat IA" },
          ]}
        />
      </div>
      <main id="main-content" className="flex-1 flex flex-col pb-16">
        {/* Hero Section */}
        <ProductHero data={heroData} />

        {/* Trust Pillars */}
        <FeatureCardsGrid
          title="Principios de confianza del módulo"
          features={trustPillars}
          columns={3}
          className="py-12 lg:py-14"
        />

        {/* Asset Showcases */}
        <AssetPair
          title="Demostración en acción"
          subtitle="Video recomendado y prueba de credibilidad para validar el sistema."
          assets={assetPair}
          className="py-14 lg:py-16"
        />

        {/* Final CTA */}
        <TrustCtaBlock
          title="Asistente IA para respuestas rápidas con respaldo documental"
          description="Consulta, valida y decide en segundos con referencias verificables dentro del mismo flujo de trabajo."
          trustPoints={["Trazabilidad por fuente", "Validación en pantalla", "Uso responsable de IA"]}
          primaryLabel="Probar Asistente IA"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Base de Datos"
          secondaryTo="/productos/base-de-datos"
          footnoteOwner="Indicadores internos de uso del Asistente IA"
        />
      </main>
      <Footer />
    </div>
  );
}
