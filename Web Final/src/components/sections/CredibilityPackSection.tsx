import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Workflow,
  Database,
  RefreshCcw,
  Bot,
  FileCheck2,
  ArrowRight,
} from "lucide-react";

const pillars = [
  {
    icon: Database,
    title: "Cobertura delimitada",
    copy: "Mostramos qué fuentes cubrimos y qué alcance tiene cada bloque de datos.",
  },
  {
    icon: ShieldCheck,
    title: "Fuente verificable",
    copy: "Cada documento relevante mantiene contexto y trazabilidad a su origen.",
  },
  {
    icon: Workflow,
    title: "Metodología visible",
    copy: "Captura, normalización, control de calidad y publicación en un flujo claro.",
  },
  {
    icon: RefreshCcw,
    title: "Actualización continua",
    copy: "Actualizamos de forma diaria y continua para sostener cobertura útil.",
  },
  {
    icon: Bot,
    title: "Sistema de IA legal especializado",
    copy: "Acelera tareas con límites claros y verificación documental.",
  },
  {
    icon: FileCheck2,
    title: "Política de correcciones",
    copy: "Si detectas un vacío o inconsistencia, existe un proceso formal de revisión.",
  },
];

export function CredibilityPackSection() {
  return (
    <section id="credibilidad" className="py-16 lg:py-20 bg-background border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
            Minimum Credibility Pack
          </p>
          <h2 className="text-foreground mb-3">
            Investigación legal con metodología, evidencia y límites explícitos.
          </h2>
          <p className="section-lead text-muted-foreground">
            Venley combina tecnología y método para que tomes decisiones con respaldo documental.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="surface-panel p-5">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <pillar.icon size={18} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pillar.copy}</p>
            </article>
          ))}
        </div>

        <div className="mt-7 grid md:grid-cols-3 gap-3">
          <Link
            to="/bases-de-datos#metodologia"
            className="inline-flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/45 hover:text-primary transition-colors"
          >
            Ver metodología
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link
            to="/bases-de-datos#gobernanza-ia"
            className="inline-flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/45 hover:text-primary transition-colors"
          >
            Ver gobernanza de IA
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link
            to="/bases-de-datos#correcciones"
            className="inline-flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/45 hover:text-primary transition-colors"
          >
            Ver política de correcciones
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
