import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { FAQSection } from "@/components/sections/FAQSection";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";

export default function PreguntasFrecuentes() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Preguntas frecuentes
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Respuestas claras para evaluar Venley con criterio.
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Aquí tienes respuestas directas sobre cobertura, metodología, búsqueda, IA y planes.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Crear cuenta gratis
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/precio">Ver precio</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <FAQSection hideIntro className="mt-8 lg:mt-10" />

        <TrustCtaBlock
          title="Respuestas claras para decidir con confianza"
          description="Cuando necesitas validar cobertura, método y uso de IA, Venley te da respuestas directas y verificables."
          trustPoints={["Fuentes verificables", "Cobertura jurídica amplia", "Precio claro"]}
          secondaryLabel="Ver precio"
          secondaryTo="/precio"
          footnoteOwner="Tablero interno de cobertura Venley"
        />
      </main>
      <Footer />
    </div>
  );
}
