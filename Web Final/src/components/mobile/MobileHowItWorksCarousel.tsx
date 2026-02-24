import { useState, useRef, useEffect } from "react";
import { Search, SlidersHorizontal, FileCheck, ChevronRight } from "lucide-react";
import { useIsTablet } from "@/hooks/use-tablet";

const steps = [
  {
    icon: Search,
    number: "1",
    title: "Busca",
    description: "Empieza por una consulta directa.",
    tabletDescription: "Empieza por una consulta directa.",
  },
  {
    icon: SlidersHorizontal,
    number: "2",
    title: "Afina",
    description: "Aplica filtros para reducir ruido.",
    tabletDescription: "Aplica filtros por campo y rango.",
  },
  {
    icon: FileCheck,
    number: "3",
    title: "Valida y usa",
    description: "Texto completo con fuente verificable.",
    tabletDescription: "Texto completo con fuente verificable.",
  },
];

export function MobileHowItWorksCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const isTablet = useIsTablet();

  // For tablet, show 2 cards (50% each), for mobile show 1 card (100%)
  const cardWidthPercent = isTablet ? 50 : 100;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const cardWidth = scrollRef.current.offsetWidth * (cardWidthPercent / 100);
      const index = Math.round(scrollLeft / cardWidth);
      if (index !== activeIndex && index >= 0 && index < steps.length) {
        setActiveIndex(index);
      }
    }
  };

  const goToNext = () => {
    const nextIndex = Math.min(activeIndex + 1, steps.length - 1);
    setActiveIndex(nextIndex);
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.offsetWidth * (cardWidthPercent / 100);
      scrollRef.current.scrollTo({
        left: nextIndex * cardWidth,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.offsetWidth * (cardWidthPercent / 100);
      scrollRef.current.scrollTo({
        left: index * cardWidth,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  // For tablet, last slide shows 2 cards, so check if we're at the last "page"
  const isLastSlide = isTablet 
    ? activeIndex >= steps.length - 2
    : activeIndex === steps.length - 1;
  
  // Dot count: for tablet showing 2 cards, we need fewer dots
  const dotCount = isTablet ? Math.ceil(steps.length / 2) : steps.length;

  

  return (
    <div className="space-y-4">
      {/* Carousel */}
      <div className="relative">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex-shrink-0 snap-center px-2 ${isTablet ? "w-1/2" : "w-full"}`}
            >
              <div className="bg-card border border-border rounded-xl p-6 flex flex-col items-center text-center">
                {/* Step mockup with window chrome */}
                <div className="w-full aspect-[4/3] bg-card border border-border rounded-lg mb-5 flex flex-col overflow-hidden shadow-sm">
                  <div className="px-3 py-1.5 border-b border-border bg-card flex items-center gap-2 flex-shrink-0">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-red-400/60" />
                      <span className="w-2 h-2 rounded-full bg-yellow-400/60" />
                      <span className="w-2 h-2 rounded-full bg-green-400/60" />
                    </div>
                    <span className="text-[9px] text-muted-foreground font-medium">venley.ai</span>
                  </div>
                  <div className="flex-1 overflow-hidden p-3">
                    <div className="bg-background rounded-lg p-3 space-y-2.5 h-full">
                      <div className="flex items-center gap-2">
                        <step.icon size={14} className="text-primary" />
                        <div className="h-2 bg-border rounded flex-1" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-2 bg-border/60 rounded w-full" />
                        <div className="h-2 bg-border/60 rounded w-3/4" />
                        <div className="h-2 bg-border/60 rounded w-1/2" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step info */}
                <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center text-primary-foreground font-bold mb-3">
                  {step.number}
                </div>
                <h3 className="card-title text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{isTablet ? step.tabletDescription : step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Next Button with tooltip */}
        {!isLastSlide && (
          <button
            onClick={goToNext}
            aria-label="Siguiente paso"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-card border border-border rounded-full p-2 shadow-md min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-secondary transition-colors group"
          >
            <ChevronRight size={20} className="text-foreground" />
            {/* Tooltip */}
            <span className="absolute right-full mr-2 px-2 py-1 bg-foreground text-background text-xs font-medium rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              Siguiente
            </span>
          </button>
        )}
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2" role="tablist" aria-label="Navegación de pasos">
        {Array.from({ length: dotCount }).map((_, index) => {
          const isActive = isTablet 
            ? Math.floor(activeIndex / 2) === index 
            : activeIndex === index;
          return (
            <button
              key={index}
              onClick={() => goToSlide(isTablet ? index * 2 : index)}
              aria-label={`Ir a paso ${index + 1}`}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={`w-2 h-2 rounded-full transition-colors ${
                  isActive ? "bg-primary" : "bg-border"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
