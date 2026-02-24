import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { FAQ_EXPRESS } from "@/lib/faq-data";
import { useIsMobileOrTablet } from "@/hooks/use-tablet";

const faqs = FAQ_EXPRESS;

export function FAQExpressSection() {
  const isMobileOrTablet = useIsMobileOrTablet();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const activeFaq = faqs[activeIndex] ?? faqs[0];

  return (
    <section id="faq" className="py-14 lg:py-16 bg-background-alt">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-6">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
            Preguntas clave
          </p>
          <h2 className="text-foreground mb-3">Resuelve tus dudas en menos de 2 minutos.</h2>
          <p className="text-lead text-muted-foreground">
            Si quieres ver el detalle completo, entra a preguntas frecuentes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto surface-panel p-4 lg:p-5">
          {isMobileOrTablet ? (
            <div className="max-w-xl mx-auto space-y-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsSelectorOpen((prev) => !prev)}
                  aria-expanded={isSelectorOpen}
                  aria-haspopup="listbox"
                  className="w-full flex items-center justify-between gap-3 surface-card px-4 py-3.5 text-left"
                >
                  <span className="text-sm font-semibold text-foreground">{activeFaq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`text-muted-foreground transition-transform ${isSelectorOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                {isSelectorOpen && (
                  <ul
                    role="listbox"
                    aria-label="Seleccionar pregunta"
                    className="absolute z-40 mt-2 w-full max-h-64 overflow-y-auto rounded-xl border border-border/70 bg-card shadow-lg"
                  >
                    {faqs.map((faq, index) => (
                      <li key={faq.question}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={activeIndex === index}
                          onClick={() => {
                            setActiveIndex(index);
                            setIsSelectorOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                            activeIndex === index
                              ? "bg-primary/8 text-primary font-semibold"
                              : "text-foreground hover:bg-muted/40"
                          }`}
                        >
                          {faq.question}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <article className="surface-card p-4">
                <h3 className="text-base font-semibold text-foreground mb-2">{activeFaq.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{activeFaq.answer}</p>
              </article>
            </div>
          ) : (
            <div className="grid grid-cols-[38%_1fr] gap-4 lg:gap-5">
              <div
                role="tablist"
                aria-orientation="vertical"
                aria-label="Preguntas frecuentes rápidas"
                className="max-h-[320px] overflow-y-auto pr-1"
              >
                {faqs.map((faq, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={faq.question}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-tab-${index}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveIndex(index)}
                      className={`w-full text-left px-3.5 py-3 border-l-[3px] rounded-r-lg transition-colors ${
                        isActive
                          ? "border-l-primary bg-primary/6 text-foreground font-semibold"
                          : "border-l-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40"
                      }`}
                    >
                      {faq.question}
                    </button>
                  );
                })}
              </div>

              <article
                role="tabpanel"
                id={`faq-panel-${activeIndex}`}
                aria-labelledby={`faq-tab-${activeIndex}`}
                className="surface-card p-5"
              >
                <h3 className="text-lg font-semibold text-foreground mb-3">{activeFaq.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{activeFaq.answer}</p>
              </article>
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <Link
            to="/preguntas-frecuentes"
            className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Ver preguntas frecuentes completas
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
