import { FileImage, FileVideo, FileCode } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AssetPlaceholder } from "@/types/productPages";

interface AssetPairProps {
  title: string;
  subtitle?: string;
  assets: [AssetPlaceholder, AssetPlaceholder];
  className?: string;
}

const assetTypeIcons: Record<AssetPlaceholder["type"], LucideIcon> = {
  image: FileImage,
  video: FileVideo,
  diagram: FileCode,
};

/**
 * Standardized two-column asset placeholder section
 * Used for displaying pairs of complementary assets (videos, images, diagrams)
 */
export function AssetPair({
  title,
  subtitle,
  assets,
  className = "",
}: AssetPairProps) {
  return (
    <section className={`py-12 lg:py-16 bg-background-alt ${className}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-8">
          <h2 className="text-foreground mb-3">{title}</h2>
          {subtitle && (
            <p className="text-lead text-muted-foreground">{subtitle}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {assets.map((asset, index) => {
            const Icon = assetTypeIcons[asset.type];
            return (
              <article
                key={index}
                className="surface-card p-6"
              >
                {/* Asset placeholder */}
                <div className="relative aspect-video bg-muted/30 rounded-lg mb-4 flex flex-col items-center justify-center border-2 border-dashed border-border">
                  <Icon size={48} className="text-muted-foreground/40 mb-3" aria-hidden="true" />
                  <p className="text-xs text-muted-foreground/60 uppercase tracking-wider font-semibold">
                    {asset.type === "image" && "Imagen"}
                    {asset.type === "video" && "Video"}
                    {asset.type === "diagram" && "Diagrama"}
                  </p>
                  {asset.dimensions && (
                    <p className="text-[10px] text-muted-foreground/40 mt-1">
                      {asset.dimensions}
                    </p>
                  )}
                </div>

                {/* Asset details */}
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {asset.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {asset.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
