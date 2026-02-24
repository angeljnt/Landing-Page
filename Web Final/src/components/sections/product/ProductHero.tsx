import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { ProductHeroData } from "@/types/productPages";

interface ProductHeroProps {
  data: ProductHeroData;
}

/**
 * Standardized product page hero section
 * Used across all product pages for consistency
 */
export function ProductHero({ data }: ProductHeroProps) {
  return (
    <section className="relative py-12 lg:py-16 hero-bg border-b border-border-subtle">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Category breadcrumb */}
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-4">
            {data.category}
          </p>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {data.title}
          </h1>

          {/* Description */}
          <p className="text-lead text-muted-foreground mb-8 max-w-2xl mx-auto">
            {data.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="hero" asChild>
              <a
                href={data.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              >
                {data.primaryCta.label}
              </a>
            </Button>

            {data.secondaryCta && (
              <Button variant="outline" asChild>
                <Link to={data.secondaryCta.to}>
                  {data.secondaryCta.label}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
