interface AssetPlaceholderProps {
  badge: string;
  title: string;
  description: string;
  hint?: string;
  ratio?: "wide" | "cinema" | "square" | "portrait";
}

const ratioClassMap: Record<NonNullable<AssetPlaceholderProps["ratio"]>, string> = {
  wide: "aspect-[16/9]",
  cinema: "aspect-[21/9]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

export function AssetPlaceholder({
  badge,
  title,
  description,
  hint = "Espacio listo para reemplazar por el recurso final.",
  ratio = "wide",
}: AssetPlaceholderProps) {
  return (
    <article className="surface-panel p-4 lg:p-5">
      <p className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
        {badge}
      </p>
      <h3 className="mt-3 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>

      <div
        className={`mt-4 ${ratioClassMap[ratio]} rounded-xl border border-dashed border-primary/30 bg-gradient-to-br from-primary/8 via-background to-card flex items-center justify-center p-4`}
      >
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">Recurso pendiente</p>
          <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
        </div>
      </div>
    </article>
  );
}
