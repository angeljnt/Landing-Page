import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_DATA } from "@/lib/faq-data";

const faqs = FAQ_DATA;

export function MobileFAQSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    setIsOpen(false);
  };

  // Auto-scroll selected item into view when dropdown opens
  useEffect(() => {
    if (isOpen && selectedRef.current && listRef.current) {
      selectedRef.current.scrollIntoView({
        behavior: 'auto',
        block: 'nearest',
      });
    }
  }, [isOpen]);

  return (
    <div className="space-y-4">
      {/* Dropdown selector */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className="w-full flex items-center justify-between gap-3 px-4 py-4 bg-card border border-border/70 rounded-xl text-left min-h-[56px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="font-medium text-foreground text-[15px] leading-snug">
            {faqs[selectedIndex].question}
          </span>
          <ChevronDown 
            size={20} 
            className={`text-muted-foreground flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            aria-hidden="true" 
          />
        </button>

        {/* Dropdown menu with scroll */}
        {isOpen && (
          <ul
            ref={listRef}
            role="listbox"
            aria-label="Seleccionar pregunta"
            className="absolute z-50 w-full mt-2 bg-card border border-border/70 rounded-xl shadow-lg overflow-hidden max-h-[min(420px,calc(100vh-220px))] overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]"
          >
            {faqs.map((faq, index) => (
              <li key={index}>
                <button
                  ref={selectedIndex === index ? selectedRef : null}
                  role="option"
                  aria-selected={selectedIndex === index}
                  onClick={() => handleSelect(index)}
                  className={`w-full px-4 py-3.5 text-left text-[15px] leading-snug transition-colors min-h-[48px] focus:outline-none focus-visible:bg-secondary ${
                    selectedIndex === index 
                      ? 'bg-primary/5 text-primary font-medium' 
                      : 'text-foreground hover:bg-secondary'
                  }`}
                >
                  {faq.question}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Answer card - always visible */}
      <div className="bg-background/80 rounded-xl p-5">
        <p className="text-muted-foreground text-[15px] leading-relaxed whitespace-pre-line">
          {faqs[selectedIndex].answer}
        </p>
      </div>
    </div>
  );
}
