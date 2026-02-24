import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Building2, GraduationCap, UserRound, CheckCircle2, Target, BarChart3 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";
import { ClaimsFootnote } from "@/components/shared/ClaimsFootnote";

const segments = [
  {
    id: "firmas-de-abogados",
    title: "Firmas de Abogados",
    icon: BriefcaseBusiness,
    copy: "Equipos que trabajan en ejercicio transaccional, investigación y litigios con fuentes formales.",
    outcome: "Menos fricción en preparación de casos y escritos.",
  },
  {
    id: "empresas",
    title: "Empresas y cumplimiento",
    icon: Building2,
    copy: "Áreas legales internas que requieren monitoreo normativo y soporte de decisiones.",
    outcome: "Mayor control regulatorio con trazabilidad documental.",
  },
  {
    id: "academia",
    title: "Academia y docencia",
    icon: GraduationCap,
    copy: "Profesores y estudiantes que necesitan casos reales y bases confiables para formación aplicada.",
    outcome: "Material académico más sólido y actualizado.",
  },
  {
    id: "independiente",
    title: "Abogados en Libre Ejercicio",
    icon: UserRound,
    copy: "Abogados que buscan productividad y capacidad de respuesta sin infraestructura compleja.",
    outcome: "Mayor velocidad de respuesta a clientes y consultas.",
  },
];

const outcomes = [
  "Menor tiempo promedio de localización de fuentes para casos recurrentes.",
  "Más consistencia argumental gracias a colecciones compartidas por equipo.",
  "Mejor preparación de clases y documentos con cobertura centralizada.",
];

const usagePath = [
  { title: "Semana 1", copy: "Definir casos de uso prioritarios y configurar colecciones iniciales por equipo." },
  { title: "Semana 2", copy: "Estandarizar criterios de búsqueda y entrenamiento de usuarios clave." },
  { title: "Semana 3", copy: "Medir productividad, iterar flujo y expandir cobertura interna de casos." },
];

const kpis = [
  { label: "Tiempo de investigación", value: "Menor", note: "Menos horas en tareas repetitivas de búsqueda." },
  { label: "Consistencia documental", value: "Mayor", note: "Mejor calidad en criterios compartidos por equipo." },
  { label: "Incorporación", value: "Más rápida", note: "Uso más claro para nuevos integrantes." },
];

export default function Clientes() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8" aria-labelledby="clientes-title">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">Clientes Venley</p>
              <h1 id="clientes-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Casos de uso por perfil profesional y contexto de trabajo.
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Diseñado principalmente para profesionales y equipos en Venezuela, y para firmas en el extranjero que gestionan asuntos jurídicos venezolanos.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a
                    href="https://app.venley.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline gap-2"
                    aria-label="Crear cuenta gratis en Venley (se abre en una pestaña nueva)"
                  >
                    Crear cuenta gratis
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

        <section className="container mx-auto px-4 lg:px-8 mt-12 lg:mt-14" aria-labelledby="clientes-kpis-title">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 size={17} className="text-primary" aria-hidden="true" />
                <h2 id="clientes-kpis-title" className="text-2xl font-bold text-foreground">
                  Métricas de impacto esperadas
                </h2>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
                {kpis.map((kpi) => (
                  <article key={kpi.label} className="surface-card p-4">
                    <p className="text-xs font-semibold text-primary mb-2">{kpi.label}</p>
                    <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{kpi.note}</p>
                  </article>
                ))}
              </div>
              <ClaimsFootnote owner="Indicadores internos de uso temprano" className="text-[11px] text-muted-foreground mt-3" />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16" aria-labelledby="clientes-segmentos-title">
          <div className="max-w-5xl mx-auto lg:grid lg:grid-cols-[270px_1fr] lg:gap-8">
            <div className="mb-5 lg:mb-0 lg:pt-1">
              <div className="flex items-center gap-2 mb-3">
                <Target size={18} className="text-primary" aria-hidden="true" />
                <h2 id="clientes-segmentos-title" className="text-2xl lg:text-3xl font-bold text-foreground">
                  Segmentos
                </h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Distintos perfiles de cliente, con prioridades de uso específicas.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-4">
              {segments.map((item) => (
                <li key={item.title}>
                  <article id={item.id} className="surface-card p-5">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <item.icon size={18} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{item.copy}</p>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">{item.outcome}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-5">
              <AssetPlaceholder
                badge="Prueba social"
                title="Caso de uso en video (cliente real)"
                description="Narrativa de problema inicial, uso real y resultado medible en 60-90 segundos."
                hint="Video MP4/WebM 1920x1080 + logo del cliente."
                ratio="wide"
              />
              <AssetPlaceholder
                badge="Evidencia comercial"
                title="Captura de resultados por segmento"
                description="Visual por vertical (firmas de abogados, empresas, academia) para reforzar relevancia de mercado."
                hint="PNG/JPG 1600x900 con mini-métricas por segmento."
                ratio="wide"
              />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16" aria-labelledby="clientes-resultados-title">
          <div className="max-w-5xl mx-auto lg:grid lg:grid-cols-[270px_1fr] lg:gap-8">
            <div className="mb-5 lg:mb-0 lg:pt-1">
              <h2 id="clientes-resultados-title" className="text-2xl lg:text-3xl font-bold text-foreground mb-3">
                Resultados esperados
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Efectos prácticos al estandarizar investigación por perfil de cliente.
              </p>
            </div>

            <div className="surface-panel p-5 lg:p-6">
              <ul className="grid gap-3 sm:grid-cols-2">
                {outcomes.map((item, index) => (
                  <li
                    key={item}
                    className={`surface-card p-3.5 text-sm text-muted-foreground flex items-start gap-2 ${
                      index === outcomes.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <CheckCircle2 size={15} className="mt-0.5 text-primary flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16" aria-labelledby="clientes-ruta-title">
          <div className="max-w-5xl mx-auto lg:grid lg:grid-cols-[270px_1fr] lg:gap-8">
            <div className="mb-5 lg:mb-0 lg:pt-1">
              <h2 id="clientes-ruta-title" className="text-2xl lg:text-3xl font-bold text-foreground mb-3">
                Ruta de uso recomendada
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Secuencia simple para adoptar Venley por equipos y consolidar resultados.
              </p>
            </div>

            <div className="surface-panel p-5 lg:p-6">
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {usagePath.map((phase) => (
                  <div key={phase.title} className="surface-card p-4">
                    <p className="text-xs font-semibold text-primary mb-2">{phase.title}</p>
                    <p className="text-sm text-muted-foreground">{phase.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16" aria-labelledby="clientes-cta-title">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-5">
              <h2 id="clientes-cta-title" className="sr-only">
                Explorar información relacionada
              </h2>
              <article className="surface-panel p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">Revisar cobertura y calidad de datos</h3>
                <p className="text-sm text-muted-foreground mb-4">Si tu enfoque es gobernanza de información, empieza por metodología y cobertura.</p>
                <Button variant="outline" asChild>
                  <Link to="/bases-de-datos">Ir a Bases de Datos</Link>
                </Button>
              </article>
              <article className="surface-panel p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">Revisar módulos de producto</h3>
                <p className="text-sm text-muted-foreground mb-4">Si tu enfoque es trabajo diario, recorre los módulos especializados.</p>
                <Button variant="outline" asChild>
                  <Link to="/productos">Ir a Productos</Link>
                </Button>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
