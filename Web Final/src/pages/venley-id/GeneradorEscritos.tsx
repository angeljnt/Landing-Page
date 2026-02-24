import { Link } from "react-router-dom";
import { ArrowRight, FileEdit, CheckCircle, Sparkles } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";

const pillars = [
  {
    icon: Sparkles,
    title: "IA con fundamentos verificados",
    copy: "Genera escritos jurídicos con citas verificadas de la base de datos Venley. No alucina porque usa data propietaria.",
  },
  {
    icon: CheckCircle,
    title: "Plantillas y mejores prácticas",
    copy: "Templates de escritos comunes: demandas, contestaciones, recursos. Formato profesional automático.",
  },
  {
    icon: FileEdit,
    title: "Edición colaborativa",
    copy: "Genera borrador con IA, luego edita y refina. Exporta a Word con formato profesional y referencias completas.",
  },
];

export default function GeneradorEscritos() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Venley I+D / Generador de Escritos
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                IA que redacta con fundamentos legales verificados de Venley
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                No alucina porque usa data verificada exclusiva. Genera demandas, contestaciones y recursos con citas jurisprudenciales reales.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Probar Generador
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
                title="Generador de Escritos en acción"
                description="Interfaz mostrando prompt + escrito generado con citas verificadas + panel de edición"
                hint="Screenshot 1920x1080 de la interfaz completa de generación"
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
          title="IA legal que no alucina porque usa data verificada"
          description="Genera escritos jurídicos con fundamentos verificados de la base de datos Venley. Templates profesionales incluidos."
          trustPoints={["Citas verificadas", "Templates incluidos", "Exportación a Word"]}
          primaryLabel="Probar Generador"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Venley I+D"
          secondaryTo="/venley-id"
          footnoteOwner="Generador de Escritos con IA"
        />
      </main>
      <Footer />
    </div>
  );
}
