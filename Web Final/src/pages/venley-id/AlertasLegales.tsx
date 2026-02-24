import { Link } from "react-router-dom";
import { ArrowRight, Bell, Filter, Mail } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";

const pillars = [
  {
    icon: Bell,
    title: "Notificaciones por materia",
    copy: "Define áreas de práctica relevantes (mercantil, laboral, penal, etc.). Recibe alertas solo de lo que importa.",
  },
  {
    icon: Filter,
    title: "Filtros personalizables",
    copy: "Elige tipos de documentos: nuevas leyes, sentencias importantes, reformas. Frecuencia diaria, semanal o mensual.",
  },
  {
    icon: Mail,
    title: "Resúmenes ejecutivos",
    copy: "Cada alerta incluye resumen ejecutivo del cambio normativo. Lee el contexto antes de revisar el documento completo.",
  },
];

export default function AlertasLegales() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Venley I+D / Alertas Legales
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Notificaciones cuando se publica normativa relevante para tu práctica
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Mantente actualizado automáticamente. Configura alertas por materia y recibe notificaciones solo de lo que importa.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Configurar Alertas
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
                title="Panel de configuración de alertas"
                description="Interfaz mostrando configuración de materias, frecuencia y preview de alertas recibidas"
                hint="Screenshot 1920x1080 del panel de alertas completo"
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
          title="Mantente actualizado sin esfuerzo"
          description="Alertas personalizadas por materia. Notificaciones solo de cambios normativos relevantes para tu práctica."
          trustPoints={["Por materia", "Resúmenes ejecutivos", "Frecuencia personalizable"]}
          primaryLabel="Configurar Alertas"
          primaryHref="https://app.venley.ai"
          secondaryLabel="Ver Venley I+D"
          secondaryTo="/venley-id"
          footnoteOwner="Alertas Legales por Materia"
        />
      </main>
      <Footer />
    </div>
  );
}
