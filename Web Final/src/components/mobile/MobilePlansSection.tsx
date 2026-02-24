import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

type PlanType = "gratuito" | "pro";
type BillingPeriod = "mensual" | "anual";

const proPrices: Record<BillingPeriod, { price: string; period: string; note?: string }> = {
  mensual: { price: "$7,99", period: "/mes", note: "No incluye impuestos." },
  anual: { price: "$54,99", period: "/año", note: "No incluye impuestos." },
};

const gratuitoPlan = {
  price: "Gratuito",
  features: [
    "Búsqueda ilimitada de sentencias, gacetas y actos",
    "Búsqueda avanzada básica (texto libre)",
    "3 colecciones con notas",
    "5 consultas de prueba con Asistente IA",
    "Versión web",
  ],
  cta: "Empieza gratis",
  href: "https://app.venley.ai/",
};

const proPlan = {
  features: [
    "Todo lo del plan gratuito",
    "Búsqueda avanzada completa (filtros por magistrado, fecha, sala)",
    "Mayor capacidad de Asistente IA según plan vigente",
    "Colecciones ilimitadas",
    "Historial de búsquedas ilimitado",
    "Versión web + aplicación móvil (iPhone y Android)",
  ],
  cta: "Ver acceso Pro",
  href: "https://app.venley.ai/",
};

export function MobilePlansSection() {
  const [planType, setPlanType] = useState<PlanType>("gratuito");
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("mensual");
  const isMobile = useIsMobile();

  const isGratuito = planType === "gratuito";

  return (
    <div>
      <div className="text-center mb-4">
        <h3 className="card-title text-foreground mb-1">
          Planes
        </h3>
        <p className="text-muted-foreground">
          Para práctica individual, firmas y academia.
        </p>
        <p className="text-xs text-muted-foreground/90 mt-2">
          El precio no incluye impuestos.
        </p>
      </div>

      {/* Plan Type Toggle */}
      <div
        role="radiogroup"
        aria-label="Tipo de plan"
        className="flex bg-secondary rounded-lg p-1 mb-4"
      >
        <button
          role="radio"
          aria-checked={planType === "gratuito"}
          onClick={() => setPlanType("gratuito")}
          className={`flex-1 py-2.5 px-3 text-sm font-medium rounded-md transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
            planType === "gratuito"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Gratuito
        </button>
        <button
          role="radio"
          aria-checked={planType === "pro"}
          onClick={() => setPlanType("pro")}
          className={`flex-1 py-2.5 px-3 text-sm font-medium rounded-md transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
            planType === "pro"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Pro
        </button>
      </div>

      {/* Plan Card */}
      <div className={`bg-card rounded-2xl p-5 ${isGratuito ? 'border border-border' : 'border-2 border-primary'}`}>
        {/* Price row with billing toggle aligned right for Pro */}
        <div className="flex items-start justify-between mb-5">
          {/* Price */}
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-foreground">
                {isGratuito ? gratuitoPlan.price : proPrices[billingPeriod].price}
              </span>
              {!isGratuito && !isMobile && (
                <span className="text-muted-foreground text-sm">{proPrices[billingPeriod].period}</span>
              )}
            </div>
            {!isGratuito && proPrices[billingPeriod].note && (
              <span className="text-xs text-primary font-medium">{proPrices[billingPeriod].note}</span>
            )}
          </div>

          {/* Pro billing toggle */}
          {!isGratuito && (
            isMobile ? (
              <div
                role="tablist"
                aria-label="Período de facturación"
                className="inline-flex items-center border border-border rounded-full p-0.5 bg-card"
                style={{ maxWidth: '160px' }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={billingPeriod === "mensual"}
                  onClick={() => setBillingPeriod("mensual")}
                  className={`relative px-3 h-7 min-w-[44px] flex items-center justify-center text-sm rounded-full transition-all duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 motion-reduce:transition-none ${
                    billingPeriod === "mensual"
                      ? "bg-primary/10 border border-primary/40 text-foreground font-semibold"
                      : "text-muted-foreground font-medium hover:text-foreground active:bg-primary/5"
                  }`}
                >
                  Mensual
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={billingPeriod === "anual"}
                  onClick={() => setBillingPeriod("anual")}
                  className={`relative px-3 h-7 min-w-[44px] flex items-center justify-center text-sm rounded-full transition-all duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 motion-reduce:transition-none ${
                    billingPeriod === "anual"
                      ? "bg-primary/10 border border-primary/40 text-foreground font-semibold"
                      : "text-muted-foreground font-medium hover:text-foreground active:bg-primary/5"
                  }`}
                >
                  Anual
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium transition-colors ${billingPeriod === "mensual" ? "text-foreground" : "text-muted-foreground"}`}>
                  Mensual
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={billingPeriod === "anual"}
                  aria-label="Cambiar entre facturación mensual y anual"
                  onClick={() => setBillingPeriod(billingPeriod === "mensual" ? "anual" : "mensual")}
                  className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                    billingPeriod === "anual" ? "bg-primary" : "bg-secondary"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-card shadow ring-0 transition duration-200 ease-in-out ${
                      billingPeriod === "anual" ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
                <span className={`text-xs font-medium transition-colors ${billingPeriod === "anual" ? "text-foreground" : "text-muted-foreground"}`}>
                  Anual
                </span>
              </div>
            )
          )}
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-5" aria-label={`Características del plan ${isGratuito ? 'gratuito' : 'Pro'}`}>
          {(isGratuito ? gratuitoPlan.features : proPlan.features).map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2 text-muted-foreground">
              <Check size={16} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        <Button variant={isGratuito ? "outline" : "hero"} size="lg" className="w-full min-h-[48px]" asChild>
          <a href={isGratuito ? gratuitoPlan.href : proPlan.href} target="_blank" rel="noopener noreferrer">
            {isGratuito ? gratuitoPlan.cta : proPlan.cta}
          </a>
        </Button>
      </div>
    </div>
  );
}
