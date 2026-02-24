import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  ShieldCheck,
  Search,
  RefreshCcw,
  LineChart,
  Layers3,
  Bot,
  FileCheck2,
  ClipboardList,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";
import { ClaimsFootnote } from "@/components/shared/ClaimsFootnote";
import { CLAIMS_METRICS } from "@/lib/claims";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";

const coverage = [
  {
    title: CLAIMS_METRICS.sentencias.label,
    size: CLAIMS_METRICS.sentencias.value,
    note: "Jurisprudencia centralizada con filtros y lectura contextual.",
  },
  {
    title: CLAIMS_METRICS.gacetas.label,
    size: CLAIMS_METRICS.gacetas.value,
    note: "Publicaciones oficiales con acceso y trazabilidad.",
  },
  {
    title: CLAIMS_METRICS.actos.label,
    size: CLAIMS_METRICS.actos.value,
    note: "Normativa consolidada para consulta rápida por materia.",
  },
  {
    title: CLAIMS_METRICS.tratados.label,
    size: CLAIMS_METRICS.tratados.value,
    note: `Cobertura internacional en ${CLAIMS_METRICS.paisesTratados.value} países contraparte.`,
  },
];

const process = [
  {
    title: "Captura",
    copy: "Recolectamos información desde fuentes públicas verificables y la organizamos por tipo documental.",
    icon: Search,
  },
  {
    title: "Normalización",
    copy: "Estandarizamos nombres, fechas, tipo de acto y metadatos para comparabilidad.",
    icon: Database,
  },
  {
    title: "Control de calidad",
    copy: "Aplicamos validaciones de consistencia sobre metadatos y referencias documentales.",
    icon: ShieldCheck,
  },
  {
    title: "Publicación inmediata",
    copy: "La información se publica apenas termina captura, normalización y auditoría.",
    icon: RefreshCcw,
  },
];

const publicFiguresGovernance = [
  "Toda cifra pública tiene un responsable interno definido.",
  "Toda cifra numérica incluye fecha de corte.",
  "Toda cifra de rendimiento se revisa antes de publicarse.",
  "Las cifras públicas se marcan como sujetas a cambios cuando corresponda.",
];

const aiGovernance = [
  "El Sistema de Inteligencia Artificial Legal especializado acelera investigación, no reemplaza criterio profesional.",
  "Las respuestas deben facilitar validación documental cuando aplica.",
  "Se explicitan límites de cobertura para reducir sobreinterpretación.",
  "Para decisiones críticas, se recomienda revisión jurídica independiente.",
];

const correctionsFlow = [
  {
    step: "Reporte",
    copy: "El usuario o equipo interno reporta vacío, inconsistencia o error potencial.",
  },
  {
    step: "Revisión",
    copy: "Se valida fuente, contexto y alcance del caso con trazabilidad documental.",
  },
  {
    step: "Corrección",
    copy: "Se actualiza el contenido y se registra el ajuste dentro del control interno.",
  },
];

const observability = [
  {
    label: "Integridad de ingestión",
    value: "Alta",
    note: "Validación continua de campos críticos y consistencia documental.",
  },
  {
    label: "Trazabilidad documental",
    value: "Explícita",
    note: "Registros con referencia de fuente y contexto verificable.",
  },
  {
    label: "Ingreso de nuevos datos",
    value: "Continuo",
    note: "Se incorpora apenas se captura, normaliza, audita y prepara.",
  },
];

export default function BasesDeDatos() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">Bases de Datos</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Cobertura, metodología y gobernanza para investigar con confianza.
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Aquí mostramos qué cubrimos, cómo procesamos la información y cómo incorporamos nuevos datos apenas están listos.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                    Probar datos en vivo
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/productos">Ver módulos de producto</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="cobertura" className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 mb-5">
              <Layers3 size={18} className="text-primary" aria-hidden="true" />
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Cobertura por tipo de fuente</h2>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
              {coverage.map((item) => (
                <article key={item.title} className="surface-panel p-5">
                  <p className="text-xs font-semibold text-primary mb-2">{item.title}</p>
                  <p className="text-2xl font-bold text-foreground mb-2">{item.size}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.note}</p>
                </article>
              ))}
            </div>
            <ClaimsFootnote className="text-[11px] text-muted-foreground mt-3" />
          </div>
        </section>

        <section id="metodologia" className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6 lg:p-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">Metodología de datos</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {process.map((item) => (
                  <article key={item.title} className="surface-card p-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
                      <item.icon size={17} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.copy}</p>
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
                badge="Visual de cobertura"
                title="Mapa de crecimiento de fuentes por categoría"
                description="Panel visual para evidenciar expansión controlada de cobertura jurídica y documental."
                hint="PNG/JPG 1600x900 o video corto de panel de control."
                ratio="wide"
              />
              <AssetPlaceholder
                badge="Visual de metodología"
                title="Diagrama del proceso de datos"
                description="Flujo de captura, normalización, validación, auditoría y publicación inmediata."
                hint="SVG/PNG 1600x900 del proceso de datos."
                ratio="wide"
              />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6">
              <div className="flex items-center gap-2 mb-4">
                <LineChart size={17} className="text-primary" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-foreground">Indicadores de calidad</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                {observability.map((metric) => (
                  <article key={metric.label} className="surface-card p-4">
                    <p className="text-xs font-semibold text-primary mb-2">{metric.label}</p>
                    <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{metric.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="gobernanza-cifras" className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardList size={17} className="text-primary" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-foreground">Gobernanza de cifras públicas</h2>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {publicFiguresGovernance.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="gobernanza-ia" className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6">
              <div className="flex items-center gap-2 mb-4">
                <Bot size={17} className="text-primary" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-foreground">Gobernanza de IA</h2>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {aiGovernance.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="correcciones" className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-6 lg:p-8">
              <div className="flex items-center gap-2 mb-5">
                <FileCheck2 size={18} className="text-primary" aria-hidden="true" />
                <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Política de correcciones</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {correctionsFlow.map((item, index) => (
                  <article key={item.step} className="surface-card p-4">
                    <p className="text-xs font-semibold text-primary mb-2">Etapa {index + 1}</p>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.step}</h3>
                    <p className="text-sm text-muted-foreground">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <TrustCtaBlock
          title="Cobertura y calidad para decidir con confianza"
          description="Cada dato pasa por captura, normalización y auditoría antes de publicarse, con trazabilidad y correcciones continuas."
          trustPoints={["Ingreso continuo de información", "Control de calidad documental", "Gobernanza de IA"]}
          secondaryLabel="Ver Producto"
          secondaryTo="/productos"
          footnoteOwner="Tablero interno de cobertura Venley"
        />
      </main>
      <Footer />
    </div>
  );
}
