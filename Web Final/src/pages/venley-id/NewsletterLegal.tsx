import { Link } from "react-router-dom";
import { ArrowRight, Mail, Users, BookOpen } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";

const pillars = [
  {
    icon: BookOpen,
    title: "Contenido curado semanal",
    copy: "Resumen de sentencias importantes, nuevas leyes y reformas. Seleccionado por abogados del equipo Venley.",
  },
  {
    icon: Users,
    title: "Para abogados y estudiantes",
    copy: "Dos ediciones: una para profesionales (análisis profundo) y otra para estudiantes (introducción a temas clave).",
  },
  {
    icon: Mail,
    title: "Directo a tu inbox",
    copy: "Cada viernes en tu correo. Formato escaneable, con links a documentos completos en Venley.",
  },
];

export default function NewsletterLegal() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Venley I+D / Newsletter Legal
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Resumen curado semanal para abogados y estudiantes
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Contenido seleccionado por equipo Venley. Cada viernes, lo más relevante de la semana en derecho venezolano directo a tu inbox.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Suscribirme al Newsletter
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
                badge="Mockup email"
                title="Vista del Newsletter Legal"
                description="Email newsletter mostrando secciones: Sentencias destacadas, Nuevas leyes, Reformas, Artículos de análisis"
                hint="Screenshot 1920x1080 de email template en cliente de correo"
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
          title="Mantente informado sin esfuerzo"
          description="Newsletter semanal gratuito con lo más relevante del derecho venezolano. Curado por abogados del equipo Venley."
          trustPoints={["100% gratuito", "Curado por abogados", "Cada viernes"]}
          primaryLabel="Suscribirme al Newsletter"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Venley I+D"
          secondaryTo="/venley-id"
          footnoteOwner="Newsletter Legal Semanal"
        />
      </main>
      <Footer />
    </div>
  );
}
