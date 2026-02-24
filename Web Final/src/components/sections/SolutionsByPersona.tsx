import { useState } from "react";
import { Scale, Building2, GraduationCap, BookOpen, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

interface Persona {
  key: string;
  label: string;
  icon: LucideIcon;
  headline: string;
  description: string;
  benefits: string[];
  quote: string;
  author: string;
}

const personas: Persona[] = [
  {
    key: "litigantes",
    label: "Abogados litigantes",
    icon: Scale,
    headline: "Encuentra criterios del TSJ en minutos, no en jornadas de búsqueda.",
    description: "Prepara escritos con menos fricción: búsqueda, filtro y verificación en un solo flujo.",
    benefits: [
      "Filtra por tribunal, magistrado, fecha, materia o número de expediente.",
      "Previsualización rápida para evaluar relevancia sin abrir cada documento.",
      "Referencia verificable en cada resultado para sustentar mejor cada cita.",
    ],
    quote: "Necesitaba una sentencia de la Sala Constitucional sobre derecho a la defensa. En Venley la encontré en 30 segundos con el número de expediente.",
    author: "Abogado litigante, Caracas",
  },
  {
    key: "firmas",
    label: "Firmas de abogados",
    icon: Building2,
    headline: "Tu equipo investiga con el mismo estándar y entrega con más consistencia.",
    description: "Estandariza la investigación jurídica de tu firma. Todos buscan en la misma base, con los mismos criterios de calidad.",
    benefits: [
      "Base de datos compartida: todo el equipo accede a las mismas 258,000+ sentencias.",
      "Colecciones para organizar jurisprudencia por caso o por cliente.",
      "Actualización diaria y continua para reducir riesgo de desactualización.",
    ],
    quote: "Desde que usamos Venley, la investigación que tomaba medio día ahora la resolvemos en la primera hora. Es indispensable para la firma.",
    author: "Socia, firma de abogados en Caracas",
  },
  {
    key: "estudiantes",
    label: "Estudiantes",
    icon: GraduationCap,
    headline: "Aprende derecho con fuentes reales, no solo con resúmenes.",
    description: "Accede a la jurisprudencia real del TSJ desde tu primer semestre. Gratis, sin límites de búsqueda.",
    benefits: [
      "Búsqueda ilimitada y gratuita de sentencias, gacetas y actos jurídicos.",
      "Interfaz clara para navegar miles de documentos legales.",
      "Sistema de IA legal especializado para acelerar lectura inicial con respaldo documental.",
    ],
    quote: "Mis compañeros siguen buscando en portales que se caen. Yo encuentro todo en Venley en un minuto. Y es gratis.",
    author: "Estudiante de Derecho, 6to semestre, UCAB",
  },
  {
    key: "profesores",
    label: "Profesores",
    icon: BookOpen,
    headline: "Enseña con jurisprudencia venezolana verificable y contextualizada.",
    description: "Prepara clases con sentencias reales y comparte colecciones con tus estudiantes.",
    benefits: [
      "258,000+ sentencias para ilustrar cualquier tema del programa.",
      "Búsqueda avanzada para encontrar sentencias específicas por criterio docente.",
      "Colecciones compartibles para crear materiales de clase con jurisprudencia real.",
    ],
    quote: "Mis estudiantes encuentran sentencias relevantes más rápido. La base y la trazabilidad mejoraron el nivel de discusión en clase.",
    author: "Catedrático de Derecho Procesal, UCAB",
  },
];

export function SolutionsByPersona() {
  const [activePersona, setActivePersona] = useState(personas[0].key);
  const [animKey, setAnimKey] = useState(0);
  const active = personas.find((p) => p.key === activePersona) ?? personas[0];

  const handleTabChange = (key: string) => {
    if (key === activePersona) return;
    setActivePersona(key);
    setAnimKey((k) => k + 1);
  };

  return (
    <section id="soluciones" aria-labelledby="soluciones-title" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 id="soluciones-title" className="text-foreground mb-4">Para cada profesional del derecho</h2>
          <p className="section-lead text-muted-foreground">Si trabajas con derecho venezolano, hay un flujo de uso adaptado a tu contexto.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div role="tablist" aria-label="Soluciones por tipo de profesional" className="flex flex-wrap justify-center gap-2 mb-10">
            {personas.map((persona) => (
              <button
                key={persona.key}
                role="tab"
                aria-selected={activePersona === persona.key}
                aria-controls={`panel-${persona.key}`}
                onClick={() => handleTabChange(persona.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 min-h-[44px] cursor-pointer ${
                  activePersona === persona.key
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                <persona.icon size={16} aria-hidden="true" />
                {persona.label}
              </button>
            ))}
          </div>

          <div key={`${active.key}-${animKey}`} id={`panel-${active.key}`} role="tabpanel" className="animate-fade-in">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-3 leading-tight">{active.headline}</h3>
                <p className="text-muted-foreground mb-6">{active.description}</p>
                <ul className="space-y-4 mb-8 stagger-active">
                  {active.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 stagger-item" style={{ animationDelay: `${index * 120}ms` }}>
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[hsl(var(--success))]/15 flex items-center justify-center mt-0.5">
                        <Check size={14} className="text-[hsl(var(--success))]" aria-hidden="true" />
                      </span>
                      <span className="text-foreground text-sm leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="hero" size="lg" asChild>
                  <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer" className="gap-2 no-underline">
                    Empieza gratis
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </Button>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <active.icon size={24} className="text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{active.label}</p>
                    <p className="text-xs text-muted-foreground">Caso de uso</p>
                  </div>
                </div>
                <blockquote className="border-l-2 border-primary/30 pl-4 mb-6">
                  <p className="text-foreground italic leading-relaxed">&ldquo;{active.quote}&rdquo;</p>
                </blockquote>
                <p className="text-sm text-muted-foreground">— {active.author}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
