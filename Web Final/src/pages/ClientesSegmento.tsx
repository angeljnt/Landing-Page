import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  UserRound,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { SegmentSwitchBar, type SegmentSwitchItem } from "@/components/clients/SegmentSwitchBar";

type SegmentKey = "firmas-de-abogados" | "empresas" | "academia" | "independiente";

type SegmentData = {
  label: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  needs: Array<{ title: string; copy: string }>;
  outcomes: string[];
};

const segmentOrder: SegmentSwitchItem[] = [
  {
    key: "firmas-de-abogados",
    label: "Firmas de Abogados",
    summary: "Transaccional, investigación y litigios con respaldo documental.",
    icon: BriefcaseBusiness,
    href: "/clientes/firmas-de-abogados",
  },
  {
    key: "empresas",
    label: "Empresas (Departamentos Legales)",
    summary: "Cumplimiento y decisiones internas con trazabilidad normativa.",
    icon: Building2,
    href: "/clientes/empresas",
  },
  {
    key: "academia",
    label: "Academia (Profesores y Estudiantes)",
    summary: "Docencia e investigación aplicada con fuentes verificables.",
    icon: GraduationCap,
    href: "/clientes/academia",
  },
  {
    key: "independiente",
    label: "Abogados en Libre Ejercicio",
    summary: "Respuesta más rápida en consultas y preparación de documentos.",
    icon: UserRound,
    href: "/clientes/independiente",
  },
];

const segmentData: Record<SegmentKey, SegmentData> = {
  "firmas-de-abogados": {
    label: "Firmas de Abogados",
    title: "Venley para Firmas de Abogados: menos búsqueda manual, mejor preparación de casos.",
    subtitle:
      "Diseñado para firmas que trabajan en ejercicio transaccional, investigación y litigios, con necesidad de respuesta rápida y criterio uniforme.",
    icon: BriefcaseBusiness,
    needs: [
      {
        title: "Preparación más rápida en todos los frentes",
        copy: "Localiza sentencias, actos y gacetas sin saltar entre portales dispersos.",
      },
      {
        title: "Consistencia entre equipos y áreas",
        copy: "Todo el equipo investiga con la misma base y reduce variaciones de criterio.",
      },
      {
        title: "Trazabilidad para sustentar cada documento",
        copy: "Cada hallazgo mantiene referencia verificable para validar escritos, informes y contratos.",
      },
    ],
    outcomes: [
      "Menor tiempo de investigación en asuntos repetitivos.",
      "Mayor consistencia técnica entre miembros de la firma.",
      "Menos retrabajo al reutilizar evidencia organizada por caso o cliente.",
    ],
  },
  empresas: {
    label: "Empresas (Departamentos Legales)",
    title: "Venley para Departamentos Legales de empresas: control normativo con trazabilidad documental.",
    subtitle:
      "Para Departamentos Legales internos que necesitan responder con rapidez y sostener decisiones con base documental verificable.",
    icon: Building2,
    needs: [
      {
        title: "Monitoreo normativo más ordenado",
        copy: "Centraliza fuentes clave para reducir dispersión de información en el Departamento Legal.",
      },
      {
        title: "Soporte a decisiones internas",
        copy: "Trabaja con evidencia verificable para informes de cumplimiento y riesgo.",
      },
      {
        title: "Colaboración entre áreas",
        copy: "Organiza criterios y hallazgos por unidad de negocio o tema regulatorio.",
      },
    ],
    outcomes: [
      "Mayor control de cambios regulatorios relevantes.",
      "Menor tiempo de respuesta en consultas internas.",
      "Mejor trazabilidad documental en procesos de cumplimiento.",
    ],
  },
  academia: {
    label: "Academia (Profesores y Estudiantes de Derecho)",
    title: "Venley para Profesores y Estudiantes de Derecho: clases y análisis con fuentes reales y verificables.",
    subtitle:
      "Para Profesores y Estudiantes de Derecho que necesitan acceso estructurado a jurisprudencia y normativa venezolana con contexto.",
    icon: GraduationCap,
    needs: [
      {
        title: "Preparación de clases y estudios más sólida",
        copy: "Encuentra casos y normas relevantes sin depender de búsquedas manuales extensas.",
      },
      {
        title: "Discusión académica con evidencia",
        copy: "Lleva a clase material verificable para análisis jurídico aplicado.",
      },
      {
        title: "Trabajo académico e investigación reproducible",
        copy: "Ordena y reutiliza fuentes por tema, curso o línea de investigación.",
      },
    ],
    outcomes: [
      "Menor tiempo de preparación de material académico.",
      "Mayor calidad en discusión de casos y precedentes en clase.",
      "Mejor reutilización de fuentes en investigaciones sucesivas.",
    ],
  },
  independiente: {
    label: "Abogados en Libre Ejercicio",
    title: "Venley para Abogados en Libre Ejercicio: velocidad y orden en cada consulta.",
    subtitle:
      "Para abogados que necesitan resolver más rápido, con respaldo documental y sin infraestructura compleja.",
    icon: UserRound,
    needs: [
      {
        title: "Respuesta más rápida al cliente",
        copy: "Reduce tiempo de búsqueda para consultas frecuentes y casos urgentes.",
      },
      {
        title: "Mejor organización personal",
        copy: "Guarda criterios y evidencia por cliente para no empezar desde cero.",
      },
      {
        title: "Mayor confianza al argumentar",
        copy: "Trabaja con información verificable para respaldar cada recomendación.",
      },
    ],
    outcomes: [
      "Más velocidad de respuesta en consultas diarias.",
      "Menos retrabajo en casos similares.",
      "Mayor claridad en preparación de argumentos y documentos.",
    ],
  },
};

export default function ClientesSegmento() {
  const { segmento } = useParams<{ segmento: string }>();
  const rawSegment = (segmento || "").toLowerCase();
  if (rawSegment === "despachos") {
    return <Navigate to="/clientes/firmas-de-abogados" replace />;
  }

  const key = rawSegment as SegmentKey;
  const data = segmentData[key];

  if (!data) {
    return <Navigate to="/clientes/firmas-de-abogados" replace />;
  }

  const SegmentIcon = data.icon;
  const profileHeadingId = `perfil-${key}-heading`;
  const needsHeadingId = `perfil-${key}-needs-heading`;
  const outcomesHeadingId = `perfil-${key}-outcomes-heading`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 lg:px-8 pt-24">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Clientes", href: "/clientes" },
            { label: data.label },
          ]}
        />
      </div>
      <main id="main-content" className="flex-1 pb-16 page-main">
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Clientes / {data.label}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {data.title}
              </h1>
              <p className="text-lead text-muted-foreground mb-8">{data.subtitle}</p>
              <p className="sr-only" aria-live="polite">
                Perfil seleccionado: {data.label}.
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

        <section className="container mx-auto px-4 lg:px-8 mt-12 lg:mt-14">
          <div className="max-w-5xl mx-auto relative">
            <aside
              className="hidden xl:block fixed z-30 w-[248px]"
              aria-label="Navegación de perfiles de cliente"
              style={{
                top: "112px",
                left: "12px",
              }}
            >
              <SegmentSwitchBar
                items={segmentOrder}
                activeKey={key}
                title="Perfiles"
                layout="vertical"
                showSummary={false}
                ariaLabel="Cambiar perfil de cliente"
                className="shadow-[0_24px_36px_-30px_hsl(var(--foreground)/0.55)]"
              />
            </aside>

            <div className="max-w-4xl">
              <div className="sticky top-[74px] lg:top-[96px] z-20 pb-4 lg:pb-5 xl:hidden">
                <SegmentSwitchBar items={segmentOrder} activeKey={key} ariaLabel="Cambiar perfil de cliente" />
              </div>

              <div id="contenido-perfil" className="space-y-6 lg:space-y-8">
                <section className="surface-panel p-6 lg:p-7" aria-labelledby={needsHeadingId}>
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-primary/12 text-primary flex items-center justify-center flex-shrink-0">
                      <SegmentIcon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p id={profileHeadingId} className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-2">
                        Perfil: {data.label}
                      </p>
                      <h2 id={needsHeadingId} className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                        Qué resuelve Venley para {data.label.toLowerCase()}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Prioridades reales para este perfil en el ejercicio profesional diario.
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {data.needs.map((item, index) => (
                      <article
                        key={item.title}
                        className={`surface-card p-5 ${index === data.needs.length - 1 ? "sm:col-span-2" : ""}`}
                      >
                        <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.copy}</p>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="surface-panel p-6 lg:p-7" aria-labelledby={outcomesHeadingId}>
                  <h2 id={outcomesHeadingId} className="text-2xl lg:text-3xl font-bold text-foreground mb-3">
                    Resultados esperados
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    Beneficios concretos después de adoptar Venley en tu flujo de trabajo.
                  </p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {data.outcomes.map((item, index) => (
                      <li
                        key={item}
                        className={`surface-card p-3.5 text-sm text-muted-foreground flex items-start gap-2 ${
                          index === data.outcomes.length - 1 ? "sm:col-span-2" : ""
                        }`}
                      >
                        <CheckCircle2 size={15} className="mt-0.5 text-primary flex-shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </section>

        <TrustCtaBlock
          title={`Venley para ${data.label}: resultados claros desde el primer día`}
          description="Investiga más rápido, trabaja con fuentes verificables y mejora la consistencia de tus decisiones jurídicas."
          trustPoints={["Menos tiempo de investigación", "Más consistencia técnica", "Menos retrabajo"]}
          secondaryLabel="Ver Cobertura y Calidad"
          secondaryTo="/bases-de-datos"
          footnoteOwner="Tablero interno de cobertura Venley"
          panelClassName="max-w-4xl"
        />
      </main>
      <Footer />
    </div>
  );
}
