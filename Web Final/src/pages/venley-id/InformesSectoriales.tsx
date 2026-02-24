import { Link } from "react-router-dom";
import { ArrowRight, FileBarChart, Building2, TrendingUp } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";

const pillars = [
  {
    icon: FileBarChart,
    title: "Compilados por industria",
    copy: "Informes especializados por sector: banca, energía, inmobiliario, laboral, tributario, etc. Data agregada de Venley.",
  },
  {
    icon: Building2,
    title: "Co-branded con firmas",
    copy: "Informe personalizado con branding de tu firma. Genera thought leadership y atrae clientes corporativos.",
  },
  {
    icon: TrendingUp,
    title: "Análisis de tendencias",
    copy: "Identifica patrones en jurisprudencia, cambios normativos y tendencias regulatorias. Basado en data propietaria Venley.",
  },
];

export default function InformesSectoriales() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Venley I+D / Informes Sectoriales
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Compilados por industria co-branded con firmas de abogados
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Enterprise - Informes personalizados con branding de tu firma. Genera thought leadership con data propietaria Venley.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="mailto:contacto@venley.ai" className="no-underline gap-2">
                    Solicitar Demo Enterprise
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
                badge="Mockup informe"
                title="Vista de Informe Sectorial"
                description="Portada + páginas internas mostrando análisis sectorial con gráficas, tendencias y branding personalizado"
                hint="Screenshot 1920x1080 de PDF report con branding corporativo"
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
          title="Thought leadership con data propietaria"
          description="Informes sectoriales personalizados con branding de tu firma. Solo para clientes Enterprise (Firmas y Departamentos Legales)."
          trustPoints={["Co-branded", "Data propietaria", "Enterprise exclusivo"]}
          primaryLabel="Solicitar Demo Enterprise"
          primaryHref="mailto:contacto@venley.ai"
          secondaryLabel="Ver Venley I+D"
          secondaryTo="/venley-id"
          footnoteOwner="Informes Sectoriales Enterprise"
        />
      </main>
      <Footer />
    </div>
  );
}
