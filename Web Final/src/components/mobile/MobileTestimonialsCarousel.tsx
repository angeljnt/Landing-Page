import { useState, useRef, useCallback, useEffect } from "react";
import { Quote } from "lucide-react";
import { testimonials, type Testimonial } from "@/components/sections/TestimonialsSection";
import { useIsMobile } from "@/hooks/use-mobile";

function MobileTestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex flex-col h-full">
      <Quote size={20} className="text-primary/30 mb-3 flex-shrink-0" aria-hidden="true" />
      <blockquote className="text-foreground text-sm leading-relaxed mb-4 flex-1">
        "{testimonial.quote}"
      </blockquote>
      <div className="flex items-center gap-3 pt-3 border-t border-border">
        <div className="w-9 h-9 rounded-full hero-gradient flex items-center justify-center text-primary-foreground font-semibold text-xs flex-shrink-0">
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

export function MobileTestimonialsCarousel() {
  const isMobile = useIsMobile();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const cardWidth = isMobile ? 0.85 : 0.48;
  const totalCards = testimonials.length;

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollLeft = el.scrollLeft;
    const itemWidth = el.scrollWidth / totalCards;
    const index = Math.round(scrollLeft / itemWidth);
    setActiveIndex(Math.min(index, totalCards - 1));
  }, [totalCards]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
        role="list"
        aria-label="Testimonios de usuarios"
      >
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="flex-shrink-0 snap-center"
            style={{ width: `${cardWidth * 100}%` }}
            role="listitem"
          >
            <MobileTestimonialCard testimonial={testimonial} />
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-2" role="tablist" aria-label="Indicador de testimonial">
        {testimonials.map((_, index) => (
          <button
            key={index}
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Testimonial ${index + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === activeIndex ? "bg-primary" : "bg-border"
            }`}
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const itemWidth = el.scrollWidth / totalCards;
              el.scrollTo({ left: itemWidth * index, behavior: "smooth" });
            }}
          />
        ))}
      </div>
    </div>
  );
}
