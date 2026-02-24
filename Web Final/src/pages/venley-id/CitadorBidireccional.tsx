import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeftRight, Network, Search } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";

const pillars = [
  {
    icon: ArrowLeftRight,
    title: "Bidireccional real",
    copy: "En sentencia → qué artículos cita. En artículo → qué sentencias lo citan. Navegación en ambas direcciones.",
  },
  {
    icon: Network,
    title: "Grafo de relaciones",
    copy: "Más de 2M+ relaciones entre sentencias y artículos. Crece con cada nuevo documento agregado.",
  },
  {
    icon: Search,
    title: "Investigación exhaustiva",
    copy: "Encuentra toda la jurisprudencia aplicable a un artículo específico sin búsquedas manuales.",
  },
];

export default function CitadorBidireccional() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Venley I+D / Citador Bidireccional
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Navegación entre sentencias y artículos en ambas direcciones
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                En cada sentencia ves qué artículos cita. En cada artículo ves qué sentencias lo citan. Único en Venezuela.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Probar Citador
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/venley-id">Ver todos los productos I+D</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-4 lg:p-6">
              <AssetPlaceholder
                badge="Mockup interactivo"
                title="Vista guiada del Citador Bidireccional"
                description="Interfaz mostrando sentencia con artículos citados + artículo con sentencias que lo citan"
                hint="Screenshot 1920x1080 de la interfaz real"
                ratio="wide"
              />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4">
              {pillars.map((pillar) => (
                <article key={pillar.title} className="surface-panel p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <pillar.icon size={18} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">{pillar.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{pillar.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TrustCtaBlock
          title="Navegación contextual única en Venezuela"
          description="Más de 2M+ relaciones entre sentencias y artículos. Encuentra toda la jurisprudencia aplicable."
          trustPoints={["2M+ relaciones", "Bidireccional real", "Único en VE"]}
          primaryLabel="Probar Citador"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Venley I+D"
          secondaryTo="/venley-id"
          footnoteOwner="Citador Bidireccional"
        />
      </main>
      <Footer />
    </div>
  );
}
