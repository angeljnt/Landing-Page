import { ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ClaimsFootnote } from "@/components/shared/ClaimsFootnote";
import { cn } from "@/lib/utils";

type TrustCtaBlockProps = {
  title: string;
  description: string;
  trustPoints?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  footnoteOwner?: string;
  className?: string;
  innerClassName?: string;
  panelClassName?: string;
};

export function TrustCtaBlock({
  title,
  description,
  trustPoints = [],
  ctaLabel = "Crear cuenta gratis",
  ctaHref = "https://app.venley.ai",
  secondaryLabel,
  secondaryTo,
  footnoteOwner,
  className = "",
  innerClassName = "",
  panelClassName = "",
}: TrustCtaBlockProps) {
  return (
    <section className={`container mx-auto px-4 lg:px-8 mt-14 lg:mt-16 ${className}`}>
      <div className={innerClassName}>
        <div className={cn("surface-panel max-w-5xl mx-auto p-6 lg:p-8 text-center", panelClassName)}>
          <div className="inline-flex items-center gap-2 mb-3 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <ShieldCheck size={14} aria-hidden="true" />
            Confianza y resultados
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-3">{title}</h2>
          <p className="text-sm lg:text-base text-muted-foreground max-w-2xl mx-auto">{description}</p>

          {trustPoints.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {trustPoints.map((point) => (
                <span key={point} className="rounded-full border border-border/65 bg-background px-3 py-1.5 text-xs text-foreground/85">
                  {point}
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button variant="hero" size="lg" asChild>
              <a href={ctaHref} target="_blank" rel="noopener noreferrer" className="no-underline gap-2">
                {ctaLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Button>
            {secondaryLabel && secondaryTo && (
              <Button variant="outline" asChild>
                <Link to={secondaryTo}>{secondaryLabel}</Link>
              </Button>
            )}
          </div>

          <ClaimsFootnote owner={footnoteOwner} className="text-[11px] text-muted-foreground mt-4" />
        </div>
      </div>
    </section>
  );
}
