import { Quote, Play } from "lucide-react";
import { useIsMobileOrTablet } from "@/hooks/use-tablet";
import { MobileTestimonialsCarousel } from "@/components/mobile/MobileTestimonialsCarousel";
import { useInView } from "@/hooks/use-in-view";

/* =========================================================
   TESTIMONIALS — Wall of Love style
   Mixed-media grid ready for text + video testimonials.
   When video URLs are available, add videoUrl to the data.
   ========================================================= */

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  initials: string;
  videoUrl?: string;
  /** Visual size: "default" or "featured" for larger cards */
  size?: "default" | "featured";
}

export const testimonials: Testimonial[] = [
  {
    quote: "Venley cambió nuestro flujo de investigación. Lo que antes tomaba medio día en portales oficiales ahora lo resolvemos en una sola sesión.",
    name: "María G.",
    title: "Socia, firma de abogados en Caracas",
    initials: "MG",
    size: "featured",
  },
  {
    quote: "Mis estudiantes encuentran sentencias relevantes más rápido y pueden validar la fuente sin salir del flujo de clase.",
    name: "Prof. Juan P.",
    title: "Catedrático de Derecho Procesal, UCAB",
    initials: "JP",
  },
  {
    quote: "La búsqueda avanzada me ahorra horas cada semana. Filtrar por sala, magistrado y fecha me da más control para preparar cada escrito.",
    name: "Ana L.",
    title: "Abogada litigante, Maracaibo",
    initials: "AL",
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  const isFeatured = testimonial.size === "featured";

  return (
    <div
      className={`bg-card border border-border rounded-2xl flex flex-col h-full hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 stagger-item ${
        isFeatured ? "p-8" : "p-6 lg:p-8"
      }`}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {testimonial.videoUrl ? (
        <div className="relative rounded-xl overflow-hidden bg-muted mb-4 aspect-video flex items-center justify-center cursor-pointer group">
          <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center group-hover:bg-primary transition-colors">
            <Play size={24} className="text-primary-foreground ml-1" />
          </div>
        </div>
      ) : (
        <Quote size={isFeatured ? 32 : 24} className="text-primary/30 mb-4 flex-shrink-0" aria-hidden="true" />
      )}
      <blockquote className={`text-foreground leading-relaxed mb-6 flex-1 ${isFeatured ? "text-lg" : ""}`}>
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3 pt-4 border-t border-border">
        <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center text-primary-foreground font-semibold text-sm flex-shrink-0">
          {testimonial.initials}
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">{testimonial.title}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const isMobileOrTablet = useIsMobileOrTablet();
  const { ref, isInView } = useInView(0.15);

  return (
    <section
      id="testimonios"
      ref={ref}
      aria-labelledby="testimonios-title"
      className="py-16 lg:py-24 bg-background"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="testimonios-title" className="text-foreground mb-4">
            Abogados que ya investigan mejor
          </h2>
          <p className="section-lead text-muted-foreground">
            Historias de uso real con foco en tiempo, trazabilidad y calidad de investigación.
          </p>
        </div>

        {isMobileOrTablet ? (
          <div className="max-w-md mx-auto md:max-w-2xl">
            <MobileTestimonialsCarousel />
          </div>
        ) : (
          <div className={`grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto ${isInView ? "stagger-active" : ""}`}>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
