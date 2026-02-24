import { Button } from "@/components/ui/button";
import { Check, Building2, Users } from "lucide-react";
import { Link } from "react-router-dom";

const corporateTiers = [
  {
    name: "Abogado en Libre Ejercicio",
    icon: Building2,
    priceLabel: "Desde $49/mes",
    features: [
      "Todo lo incluido en Plan Pro",
      "Case Manager para gestión de casos",
      "Base de datos exclusivas: Organismos y Tratados",
      "Team Collaboration",
      "Soporte prioritario <4 horas"
    ],
    cta: "Ver detalles",
    href: "https://app.venley.ai/",
    highlighted: false
  },
  {
    name: "Equipos y Organizaciones",
    icon: Users,
    priceLabel: "Cotización personalizada",
    features: [
      "Todo lo incluido en Plan Pro",
      "Acceso a 4 Agentes Especializados de IA (Analista, Investigador, Redactor, Revisor)",
      "Licencias flexibles (2 a 50+ usuarios)",
      "Admin Dashboard",
      "SSO (Single Sign-On)",
      "Account Manager dedicado",
      "SLA 99.9% uptime",
      "Integraciones custom"
    ],
    cta: "Solicitar cotización",
    href: "mailto:contacto@venley.ai?subject=Solicitud de cotización empresarial",
    highlighted: true
  }
];

export function CorporatePricingSection() {
  return (
    <section
      id="planes-corporativos"
      aria-labelledby="corporate-plans-title"
      className="py-16 lg:py-24 bg-muted/30"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="corporate-plans-title" className="text-foreground mb-3">
            Planes Corporativos
          </h2>
          <p className="section-lead text-muted-foreground max-w-2xl mx-auto">
            Para abogados en libre ejercicio, equipos legales y organizaciones que necesitan más poder.
          </p>
        </div>

        {/* Cards Container */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="grid md:grid-cols-2 gap-6">
            {corporateTiers.map((tier, index) => {
              const Icon = tier.icon;
              return (
                <div
                  key={index}
                  className={`surface-panel p-6 hover:shadow-md transition-shadow flex flex-col h-full ${
                    tier.highlighted ? "border-2 border-primary" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon size={24} className="text-primary" aria-hidden="true" />
                    <h3 className="card-title text-foreground">{tier.name}</h3>
                  </div>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-2xl font-bold text-foreground">{tier.priceLabel}</span>
                  </div>

                  <ul className="space-y-3 mb-6 flex-1" aria-label={`Características de ${tier.name}`}>
                    {tier.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2 text-muted-foreground text-sm">
                        <Check size={16} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={tier.highlighted ? "hero" : "outline"}
                    size="lg"
                    className="w-full mt-auto"
                    asChild
                  >
                    <a href={tier.href} target="_blank" rel="noopener noreferrer">{tier.cta}</a>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Messaging Block */}
        <div className="max-w-3xl mx-auto">
          <div className="surface-panel p-8 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Cotización según necesidades reales
            </h3>
            <div className="space-y-3 text-muted-foreground mb-6">
              <p>
                Cada organización tiene necesidades distintas. Cotizamos el plan según el tamaño de tu equipo,
                funcionalidades requeridas y volumen de uso. Sin costos ocultos, sin sorpresas. Precio claro desde el primer contacto.
              </p>
              <p>
                Nuestros planes corporativos incluyen facturación anual con descuento, migración asistida
                desde otras plataformas y onboarding personalizado.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="hero" size="lg" asChild>
                <a href="mailto:contacto@venley.ai?subject=Solicitud de cotización empresarial">
                  Solicitar cotización empresarial
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/productos/agentes-ia">
                  Ver Agentes IA
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
