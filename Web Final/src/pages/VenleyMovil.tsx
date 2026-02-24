import { useState } from "react";
import { Link } from "react-router-dom";
import { Smartphone, Search, FolderOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AppBadgesSection } from "@/components/sections/AppBadgesSection";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import {
  BaseCompletaMockup,
  ColeccionesSincronizadasMockup,
  ComparteColaboraMockup,
} from "@/components/mockups/VenleyMovilMockups";

export type VenleyMovilFeatureKey =
  | "base-completa"
  | "colecciones-sincronizadas"
  | "comparte-colabora";

interface FeatureTab {
  key: VenleyMovilFeatureKey;
  label: string;
  icon: LucideIcon;
  subtitle: string;
}

const featureTabs: FeatureTab[] = [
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
    icon: Smartphone,
    subtitle: "Genera código QR para compartir colecciones. Tu equipo escanea y recibe todo al instante.",
  },
];

export default function VenleyMovil() {
  const [activeFeature, setActiveFeature] = useState<VenleyMovilFeatureKey>("base-completa");

  const featureVisuals: Record<VenleyMovilFeatureKey, React.ReactNode> = {
    "base-completa": <BaseCompletaMockup />,
    "colecciones-sincronizadas": <ColeccionesSincronizadasMockup />,
    "comparte-colabora": <ComparteColaboraMockup />,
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
                  <Smartphone size={14} aria-hidden="true" />
                  Venley Móvil
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
                  Búsqueda legal desde tu teléfono. Gratis y sin límites.
                </h1>
                <p className="text-lead text-muted-foreground mb-8">
                  App iOS disponible ahora. Descarga gratis y accede a sentencias, gacetas y actos desde cualquier lugar.
                </p>

                {/* Feature Pills */}
                <div className="mb-8">
                  <div
                    role="tablist"
                    aria-label="Características de Venley Móvil"
                    className="flex flex-col gap-2"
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
                    to="/productos"
                    className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    Ver producto web
                  </Link>
                </div>
              </div>

              {/* Right: Mockup Showcase */}
              <div className="lg:pl-4 flex justify-center">
                <div className="relative max-w-[320px] w-full">
                  {/* Glow background */}
                  <div className="absolute -inset-3 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-3xl blur-xl" aria-hidden="true" />

                  {/* Mockup container */}
                  <div key={activeFeature} className="relative animate-fade-in">
                    {featureVisuals[activeFeature]}
                  </div>

                  {/* Feature subtitle */}
                  <p key={`subtitle-${activeFeature}`} className="text-sm text-muted-foreground text-center mt-3 animate-fade-in px-4">
                    {activeTab.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* APP BADGES */}
        <AppBadgesSection />

        {/* CTA */}
        <section className="py-16 lg:py-24">
          <TrustCtaBlock
            title="Descarga Venley Móvil gratis y empieza a buscar"
            description="App iOS disponible ahora. Búsqueda de sentencias, gacetas y actos desde tu teléfono."
            trustPoints={["100% gratuito", "Búsquedas ilimitadas", "Sincronización con web"]}
            primaryLabel="Descargar en App Store"
            primaryHref="https://apps.apple.com/ve/app/venley/"
            secondaryLabel="Ver producto web"
            secondaryTo="/productos"
            footnoteOwner="Venley Móvil v1.0"
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
