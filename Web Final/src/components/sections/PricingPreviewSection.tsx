import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

type BillingPeriod = "mensual" | "anual";

const freePlan = {
  title: "Gratuito",
  price: "Gratuito",
  features: [
    "Búsqueda de sentencias, gacetas y actos",
    "3 colecciones con notas",
  ],
};

const proPlan = {
  title: "Pro",
  prices: {
    mensual: "$7,99/mes",
    anual: "$57,99/año",
  },
  features: [
    "Base de datos completa",
    "Búsqueda avanzada",
    "Colecciones ilimitadas",
    "Asistente de IA ilimitado con fuentes verificables",
  ],
};

export function PricingPreviewSection() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("mensual");
  return (
    <section id="precio-preview" className="py-14 lg:py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-8">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
            Precio
          </p>
          <h2 className="text-foreground mb-3">Planes claros para empezar hoy.</h2>
          <p className="text-lead text-muted-foreground">
            Empieza gratis y sube a Pro cuando necesites más capacidad.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-3 mb-5">
            {/* Free Plan */}
            <article className="surface-card p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary mb-2">
                {freePlan.title}
              </p>
              <p className="text-[1.65rem] font-bold text-foreground mb-3 leading-none">{freePlan.price}</p>
              <ul className="space-y-2 mb-4">
                {freePlan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                    <Check size={14} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>

            {/* Pro Plan */}
            <article className="surface-card p-4 border-2 border-primary">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                  {proPlan.title}
                </p>

                {/* Billing Toggle */}
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-medium transition-colors ${billingPeriod === "mensual" ? "text-foreground" : "text-muted-foreground"}`}>
                    Mensual
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={billingPeriod === "anual"}
                    aria-label="Cambiar entre facturación mensual y anual"
                    onClick={() => setBillingPeriod(billingPeriod === "mensual" ? "anual" : "mensual")}
                    className={`relative inline-flex h-4 w-8 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      billingPeriod === "anual" ? "bg-primary" : "bg-secondary"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-3 w-3 transform rounded-full bg-card shadow ring-0 transition duration-200 ease-in-out ${
                        billingPeriod === "anual" ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <span className={`text-[10px] font-medium transition-colors ${billingPeriod === "anual" ? "text-foreground" : "text-muted-foreground"}`}>
                    Anual
                  </span>
                </div>
              </div>

              <p className="text-[1.65rem] font-bold text-foreground mb-3 leading-none">
                {proPlan.prices[billingPeriod]}
              </p>
              <ul className="space-y-2 mb-4">
                {proPlan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                    <Check size={14} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="hero" asChild>
            <Link to="/precio" className="no-underline gap-2">
              Ver precio completo
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Button>
          <a
            href="https://app.venley.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Crear cuenta gratis
          </a>
        </div>
        <p className="text-xs text-muted-foreground mt-3 text-center">El precio no incluye impuestos.</p>
      </div>
    </section>
  );
}
