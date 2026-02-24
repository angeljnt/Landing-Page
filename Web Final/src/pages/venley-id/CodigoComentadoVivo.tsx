import { Link } from "react-router-dom";
import { ArrowRight, FileText, Link2, Clock } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";

const pillars = [
  {
    icon: FileText,
    title: "Contexto en cada artículo",
    copy: "Cada artículo muestra su evolución completa: derogaciones, reformas, versiones anteriores y jurisprudencia vinculada.",
  },
  {
    icon: Link2,
    title: "Hipervínculos automáticos",
    copy: "Referencias a otros artículos se convierten en links navegables. Salta entre artículos relacionados sin salir del documento.",
  },
  {
    icon: Clock,
    title: "Actualización continua",
    copy: "El código se actualiza automáticamente con nuevas sentencias y reformas. Siempre vigente, siempre contextualizado.",
  },
];

export default function CodigoComentadoVivo() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Venley I+D / Código Comentado Vivo
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Cada artículo enriquecido con contexto jurisprudencial y normativo
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Como un código comentado interactivo en tiempo real. Cada artículo muestra derogaciones, reformas y jurisprudencia aplicable automáticamente.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Probar Código Vivo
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
                title="Vista de artículo enriquecido"
                description="Artículo con contexto de reformas, derogaciones y jurisprudencia vinculada visible en el mismo viewer"
                hint="Screenshot 1920x1080 mostrando artículo con panel lateral de contexto"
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
          title="Código comentado que se actualiza automáticamente"
          description="50K+ artículos enriquecidos con contexto jurisprudencial. Como tener un código comentado interactivo siempre vigente."
          trustPoints={["50K+ artículos", "500K+ hipervínculos", "Actualización continua"]}
          primaryLabel="Probar Código Vivo"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Venley I+D"
          secondaryTo="/venley-id"
          footnoteOwner="Código Comentado Vivo"
        />
      </main>
      <Footer />
    </div>
  );
}
