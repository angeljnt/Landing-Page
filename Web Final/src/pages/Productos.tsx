import { Link } from "react-router-dom";
import { ArrowRight, Scale, Globe2, Sparkles, FolderOpen, Workflow } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";

const productModules = [
  {
    title: "Base de Datos",
    icon: Scale,
    route: "/productos/base-de-datos",
    copy: "Sentencias, gacetas y actos jurídicos en un flujo único de investigación.",
  },
  {
    title: "Tratados y Convenios",
    icon: Globe2,
    route: "/productos/tratados-convenios",
    copy: "Mapa y listado por país contraparte para navegar tratados vinculados con Venezuela.",
  },
  {
    title: "Asistente IA con fuentes",
    icon: Sparkles,
    route: "/productos/chat-ia",
    copy: "Sistema de Inteligencia Artificial Legal especializado con referencias verificables.",
  },
  {
    title: "Colecciones",
    icon: FolderOpen,
    route: "/productos/colecciones",
    copy: "Organiza evidencia por caso o cliente para reutilizar trabajo en equipo.",
  },
];

const valueFlow = [
  {
    step: "01",
    title: "Investigar",
    copy: "Base de Datos y Tratados para ubicar evidencia formal.",
  },
  {
    step: "02",
    title: "Interpretar",
    copy: "El Asistente IA acelera la lectura inicial con trazabilidad documental.",
  },
  {
    step: "03",
    title: "Resolver",
    copy: "Colecciones convierte hallazgos en activos reutilizables.",
  },
];

export default function Productos() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">Productos Venley</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Módulos conectados para investigar, validar y ejecutar mejor.
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Esta página te permite evaluar el producto con casos de uso reales, sin depender de una sola pantalla.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Probar Venley
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/bases-de-datos#metodologia">Ver metodología y calidad</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 mb-5">
              <Workflow size={18} className="text-primary" aria-hidden="true" />
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Mapa de módulos</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {productModules.map((module) => (
                <article key={module.title} className="surface-panel p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <module.icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{module.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{module.copy}</p>
                  <Button variant="outline" size="sm" asChild>
                    <Link to={module.route}>Explorar módulo</Link>
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6 lg:p-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-5">Cómo se conectan para darte valor inmediato</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {valueFlow.map((item) => (
                  <article key={item.step} className="surface-card p-4">
                    <p className="text-xs font-semibold text-primary mb-2">{item.step}</p>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-5">
              <AssetPlaceholder
                badge="Video recomendado"
                title="Recorrido completo: desde el inicio de sesión hasta respuestas en segundos"
                description="Video de producto con transición real entre Base de Datos, Tratados, Asistente IA y Colecciones."
                hint="Video MP4/WebM 1920x1080 de 60-90 segundos."
                ratio="wide"
              />
              <AssetPlaceholder
                badge="Recurso comercial"
                title="Captura de módulos conectados"
                description="Visual comercial para mostrar cómo cada módulo aporta al flujo de investigación."
                hint="PNG/JPG 1600x900 con interfaz real de Venley."
                ratio="wide"
              />
            </div>
          </div>
        </section>

        <TrustCtaBlock
          title="Producto completo para investigar más rápido y decidir con respaldo"
          description="Base de Datos, Tratados, Asistente IA y Colecciones conectados en un solo flujo para el ejercicio profesional."
          trustPoints={["Fuentes verificables", "Cobertura jurídica amplia", "Respuestas en segundos"]}
          secondaryLabel="Ver Cobertura y Calidad"
          secondaryTo="/bases-de-datos"
          footnoteOwner="Tablero interno de cobertura Venley"
        />
      </main>
      <Footer />
    </div>
  );
}
