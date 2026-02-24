import { ArrowRight, Database, FolderKanban, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const pages = [
  {
    title: "Productos",
    description: "Mapa de módulos para entender qué resuelve Venley y cómo se conectan.",
    to: "/productos",
    icon: FolderKanban,
    highlights: ["Módulos y casos de uso", "Flujo real de trabajo"],
    children: [
      { label: "Base de Datos", to: "/productos/base-de-datos" },
      { label: "Tratados y Convenios", to: "/productos/tratados-convenios" },
      { label: "Asistente IA", to: "/productos/chat-ia" },
      { label: "Colecciones", to: "/productos/colecciones" },
    ],
  },
  {
    title: "Bases de Datos",
    description: "Cobertura, metodología, sistema de IA legal y política de correcciones.",
    to: "/bases-de-datos",
    icon: Database,
    highlights: ["Cobertura y metodología", "Calidad y correcciones"],
    children: [
      { label: "Cobertura", to: "/bases-de-datos#cobertura" },
      { label: "Metodología", to: "/bases-de-datos#metodologia" },
      { label: "Gobernanza de IA", to: "/bases-de-datos#gobernanza-ia" },
      { label: "Correcciones", to: "/bases-de-datos#correcciones" },
    ],
  },
  {
    title: "Clientes",
    description: "Escenarios de uso por segmento profesional.",
    to: "/clientes/firmas-de-abogados",
    icon: Building2,
    highlights: ["Perfiles de uso reales", "Resultados por segmento"],
    children: [
      { label: "Firmas de Abogados", to: "/clientes/firmas-de-abogados" },
      { label: "Departamentos Legales", to: "/clientes/empresas" },
      { label: "Profesores y Estudiantes", to: "/clientes/academia" },
      { label: "Abogados en Libre Ejercicio", to: "/clientes/independiente" },
    ],
  },
];

export function SatellitePagesSection() {
  return (
    <section className="py-16 lg:py-20 bg-card border-y border-border-subtle">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">Explora en profundidad</p>
          <h2 className="text-foreground mb-3">Guías completas para evaluar Venley</h2>
          <p className="text-lead text-muted-foreground">
            Cada sección responde una decisión concreta: producto, datos y ajuste por tipo de cliente.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
          {pages.map((page) => (
            <article key={page.to} className="rounded-2xl border border-border bg-background p-5 hover:border-primary/35 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <page.icon size={18} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{page.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{page.description}</p>

              <div className="space-y-1.5 mb-4">
                {page.highlights.map((highlight) => (
                  <p key={highlight} className="text-xs text-foreground/80 rounded-md bg-card px-2 py-1 border border-border/80">
                    {highlight}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {page.children.map((child) => (
                  <Link
                    key={child.to}
                    to={child.to}
                    className="text-[11px] font-semibold rounded-full border border-border px-2.5 py-1 hover:border-primary/45 hover:text-primary transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>

              <Link
                to={page.to}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
              >
                Ver página
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
