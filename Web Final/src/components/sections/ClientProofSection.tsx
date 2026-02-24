import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";

const highlights = [
  {
    quote:
      "Lo que antes tomaba medio día entre portales, ahora lo resolvemos en una sola sesión.",
    author: "Socia, firma de abogados en Caracas",
  },
  {
    quote:
      "Mis estudiantes encuentran sentencias relevantes más rápido y validan la fuente en el mismo flujo.",
    author: "Catedrático de Derecho Procesal, UCAB",
  },
];

export function ClientProofSection() {
  return (
    <section id="prueba-social" className="py-12 lg:py-14 bg-background border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-xl mx-auto text-center mb-6">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
            Prueba social
          </p>
          <h2 className="text-foreground mb-3">
            Equipos legales ya están investigando más rápido con Venley.
          </h2>
          <p className="text-lead text-muted-foreground">
            Resultados reales en Firmas de Abogados, empresas y academia.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-3 mb-4">
            {highlights.map((item) => (
              <article key={item.quote} className="surface-card p-4">
                <Quote size={18} className="text-primary/40 mb-2.5" aria-hidden="true" />
                <blockquote className="text-sm text-foreground leading-relaxed mb-2.5">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <p className="text-xs text-muted-foreground">{item.author}</p>
              </article>
            ))}
          </div>

          <div className="flex justify-center">
            <Link
              to="/clientes/firmas-de-abogados"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Ver más casos de uso
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
