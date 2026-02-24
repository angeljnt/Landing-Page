import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { FAQ_DATA, FAQ_CATEGORY_LABELS, type FAQItem, type FAQCategory } from "@/lib/faq-data";

type FAQCategoryWithTodo = "todo" | FAQCategory;

const categoryLabels = FAQ_CATEGORY_LABELS;
const faqs = FAQ_DATA;

export function DesktopFAQSection() {
  const [activeCategory, setActiveCategory] = useState<FAQCategoryWithTodo>("todo");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const filteredFaqs = useMemo(() => {
    if (activeCategory === "todo") return faqs;
    return faqs.filter((faq) => faq.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category: FAQCategoryWithTodo) => {
    setActiveCategory(category);
    setActiveIndex(0);
    setIsTransitioning(false);
  };

  const handleTabChange = useCallback((index: number) => {
    if (index === activeIndex) return;

    if (prefersReducedMotion.current) {
      setActiveIndex(index);
    } else {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex(index);
        setIsTransitioning(false);
      }, 120);
    }

    // Auto-scroll selected item into view
    setTimeout(() => {
      tabRefs.current[index]?.scrollIntoView({
        behavior: prefersReducedMotion.current ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }, 10);
  }, [activeIndex]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent, index: number) => {
    let newIndex = index;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        newIndex = index < filteredFaqs.length - 1 ? index + 1 : 0;
        break;
      case "ArrowUp":
        event.preventDefault();
        newIndex = index > 0 ? index - 1 : filteredFaqs.length - 1;
        break;
      case "Home":
        event.preventDefault();
        newIndex = 0;
        break;
      case "End":
        event.preventDefault();
        newIndex = filteredFaqs.length - 1;
        break;
      default:
        return;
    }

    tabRefs.current[newIndex]?.focus();
    handleTabChange(newIndex);
  }, [handleTabChange, filteredFaqs.length]);

  const activeFaq = filteredFaqs[activeIndex] ?? filteredFaqs[0];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center" role="group" aria-label="Filtrar por categoría">
        {categoryLabels.map((cat) => {
          const count = cat.key === "todo" ? faqs.length : faqs.filter((f) => f.category === cat.key).length;
          return (
            <button
              key={cat.key}
              onClick={() => handleCategoryChange(cat.key)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeCategory === cat.key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              {cat.label}
              <span className="ml-1.5 text-xs opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-[36%_1fr] gap-6 lg:gap-7">
        {/* Left column - Questions list with scroll */}
        <div
          ref={listRef}
          role="tablist"
          aria-orientation="vertical"
          aria-label="Preguntas frecuentes"
          className="flex flex-col max-h-[min(500px,calc(100vh-300px))] overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] relative"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 8px, black calc(100% - 8px), transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 8px, black calc(100% - 8px), transparent 100%)',
          }}
        >
          {filteredFaqs.map((faq, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${activeCategory}-${index}`}
                ref={(el) => { tabRefs.current[index] = el; }}
                role="tab"
                id={`faq-tab-${index}`}
                aria-selected={isActive}
                aria-controls={`faq-panel-${index}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleTabChange(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`
                  relative text-left px-4 py-3.5 transition-colors duration-150
                  border-l-[3px] rounded-r-lg flex-shrink-0
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
                  ${isActive
                    ? "border-l-primary bg-primary/5 font-semibold text-foreground"
                    : "border-l-transparent hover:bg-muted/50 text-muted-foreground hover:text-foreground"
                  }
                `}
              >
                <span className="flex items-center gap-2">
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" aria-hidden="true" />
                  )}
                  <span>{faq.question}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right column - Answer panel */}
        <div className="relative min-h-[300px] max-h-[560px] overflow-y-auto">
          {activeFaq && (
            <div
              role="tabpanel"
              id={`faq-panel-${activeIndex}`}
              aria-labelledby={`faq-tab-${activeIndex}`}
              className={`
                rounded-xl bg-background/80 p-6
                transition-all duration-200 ease-out
                ${isTransitioning ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"}
              `}
            >
              <h3 className="font-semibold text-foreground mb-4 text-lg">
                {activeFaq.question}
              </h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {activeFaq.answer}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
