import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { PlansSection } from "@/components/sections/PlansSection";
import { CorporatePricingSection } from "@/components/sections/CorporatePricingSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const useCases = [
  {
    title: "Empieza gratis",
    copy: "Ideal para probar búsquedas, cobertura y flujo de trabajo.",
  },
  {
    title: "Sube a Pro",
    copy: "Para uso diario con filtros avanzados, más capacidad y más velocidad de respuesta.",
  },
  {
    title: "Escala por equipo",
    copy: "Firmas de Abogados y Departamentos Legales pueden estandarizar su trabajo con una misma base.",
  },
];

const pricingFaq = [
  {
    question: "¿Cómo empiezo?",
    answer: "Crea tu cuenta y empieza de inmediato con el plan gratuito.",
  },
  {
    question: "¿El precio incluye impuestos?",
    answer: "No. El precio mostrado no incluye impuestos.",
  },
  {
    question: "¿Puedo cambiar de plan después?",
    answer: "Sí. Puedes pasar de gratuito a Pro cuando lo necesites.",
  },
  {
    question: "¿El plan Pro limita búsquedas?",
    answer: "No limita búsquedas. El plan Pro añade capacidad, funciones y más profundidad de uso.",
  },
  {
    question: "¿Cómo funciona el proceso de cotización corporativa?",
    answer: "Contáctanos por email o el formulario de cotización. Te respondemos con una propuesta personalizada según el tamaño de tu equipo, funcionalidades necesarias y volumen de uso. Precio claro desde el primer contacto.",
  },
  {
    question: "¿Puedo probar antes de contratar para mi organización?",
    answer: "Sí. Puedes empezar con cuentas individuales en el plan gratuito para probar la plataforma. Para demos personalizadas con funcionalidades corporativas (Admin Dashboard, SSO, etc.), contáctanos directamente.",
  },
  {
    question: "¿El precio es por usuario o fijo?",
    answer: "Depende del plan. Para equipos pequeños (2-10 usuarios) ofrecemos paquetes con precio fijo. Para organizaciones grandes (10+ usuarios), el precio es por licencia con descuentos por volumen.",
  },
  {
    question: "¿Qué incluye la migración asistida?",
    answer: "Incluye transferencia de colecciones, configuración de usuarios y roles, capacitación del equipo y soporte técnico durante el proceso de adopción. El tiempo de migración depende del volumen de datos.",
  },
  {
    question: "¿Qué son los 4 agentes especializados de IA?",
    answer: "Son herramientas de IA especializadas exclusivas del plan corporativo: Analista (encuadre jurídico del caso), Investigador (búsqueda de evidencia verificable), Redactor (construcción de escritos largos) y Revisor (stress test adversarial). Trabajan de forma individual o combinada según la complejidad del caso.",
  },
  {
    question: "¿Cuándo debo usar workflows de 1 vs 4 agentes?",
    answer: "Usa 1 agente para tareas puntuales (diagnóstico, búsqueda rápida, auditoría de escrito). Usa 2-3 agentes para casos de complejidad media. Usa los 4 agentes (flujo completo) para producción de demandas robustas, casos de alto riesgo o cuando necesites trazabilidad completa desde hechos hasta revisión final.",
  },
  {
    question: "¿La inducción de los agentes tiene costo adicional?",
    answer: "No. La capacitación personalizada para usar los 4 agentes está incluida en el plan corporativo sin costo adicional. Te enseñamos cuándo usar cada agente y cómo aprovechar los workflows según tus casos de uso específicos.",
  },
  {
    question: "¿Pueden desarrollar agentes especializados para nuestro equipo?",
    answer: "Sí. Para organizaciones con necesidades específicas, podemos desarrollar agentes personalizados adaptados a tu flujo de trabajo, área de práctica o requerimientos particulares. Contáctanos para evaluar viabilidad, alcance y cotización del desarrollo custom.",
  },
];

export default function Precio() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Precio
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Planes simples para investigar mejor desde hoy.
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Empieza gratis. Sube a Pro cuando quieras más capacidad y más velocidad de respuesta.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Crear cuenta ahora
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/productos">Ver producto</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <PlansSection />

        <CorporatePricingSection />

        <section className="container mx-auto px-4 lg:px-8 mt-8 lg:mt-10">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6 lg:p-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-5">
                ¿Qué camino te conviene?
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {useCases.map((item) => (
                  <article key={item.title} className="surface-card p-4">
                    <p className="text-sm font-semibold text-foreground mb-2">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6 lg:p-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                Preguntas sobre precio
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {pricingFaq.map((item, index) => (
                  <AccordionItem key={item.question} value={`price-faq-${index}`}>
                    <AccordionTrigger className="text-left text-sm font-semibold text-foreground">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <p className="text-xs text-muted-foreground mt-4">
                Si tienes dudas de cobertura o metodología, revisa Bases de Datos antes de decidir.
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="surface-panel p-6 text-center max-w-5xl mx-auto">
            <p className="text-sm text-muted-foreground mb-4">
              Precio claro, cobertura real y fuentes verificables para decidir con confianza.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="gap-2 no-underline">
                Crear cuenta ahora
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </Button>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
              <Link to="/bases-de-datos" className="hover:text-foreground transition-colors">
                Ver cobertura y metodología
              </Link>
              <Link to="/preguntas-frecuentes" className="hover:text-foreground transition-colors">
                Ver preguntas frecuentes
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
