import { Scale, FileText, ScrollText, SlidersHorizontal, Sparkles, FolderOpen, Globe2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type FeatureKey = "sentencias" | "gacetas" | "actos" | "busqueda-avanzada" | "ai-chat" | "colecciones" | "tratados-convenios";

interface Feature {
  key: FeatureKey;
  label: string;
  icon: LucideIcon;
}

const features: Feature[] = [
  { key: "sentencias", label: "Sentencias TSJ", icon: Scale },
  { key: "gacetas", label: "Gacetas Oficiales", icon: FileText },
  { key: "actos", label: "Actos Jurídicos", icon: ScrollText },
  { key: "busqueda-avanzada", label: "Buscador Avanzado", icon: SlidersHorizontal },
  { key: "ai-chat", label: "Asistente IA", icon: Sparkles },
  { key: "colecciones", label: "Colecciones", icon: FolderOpen },
  { key: "tratados-convenios", label: "Tratados y Convenios", icon: Globe2 },
];

interface FeaturePillsBarProps {
  activeFeature: FeatureKey;
  onFeatureChange: (feature: FeatureKey) => void;
}

export function FeaturePillsBar({ activeFeature, onFeatureChange }: FeaturePillsBarProps) {
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % features.length;
    if (e.key === "ArrowLeft") nextIndex = (index - 1 + features.length) % features.length;
    if (e.key === "Home") nextIndex = 0;
    if (e.key === "End") nextIndex = features.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      onFeatureChange(features[nextIndex].key);
      const container = e.currentTarget.parentElement;
      if (container) {
        const nextButton = container.children[nextIndex] as HTMLButtonElement;
        nextButton?.focus();
      }
    }
  };

  return (
    <section
      className="py-3 bg-card border-b border-border-subtle overflow-hidden"
      aria-label="Navegación de funcionalidades"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div
          role="tablist"
          aria-label="Funcionalidades del producto"
          className="flex gap-2 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-1 justify-start lg:justify-center"
        >
          {features.map((feature, index) => (
            <button
              key={feature.key}
              role="tab"
              aria-selected={activeFeature === feature.key}
              tabIndex={activeFeature === feature.key ? 0 : -1}
              onClick={() => onFeatureChange(feature.key)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                whitespace-nowrap snap-start transition-all duration-200
                min-h-[44px] cursor-pointer
                ${activeFeature === feature.key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }
              `}
            >
              <feature.icon size={16} aria-hidden="true" />
              {feature.label}
            </button>
          ))}
          <span className="flex items-center px-3 text-sm text-muted-foreground/60 whitespace-nowrap">
            y más...
          </span>
        </div>
      </div>
    </section>
  );
}
