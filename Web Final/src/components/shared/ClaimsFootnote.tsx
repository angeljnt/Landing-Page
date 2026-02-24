import { getClaimsFootnote } from "@/lib/claims";

interface ClaimsFootnoteProps {
  owner?: string;
  className?: string;
}

export function ClaimsFootnote({ owner, className }: ClaimsFootnoteProps) {
  return (
    <p className={className ?? "text-[11px] text-muted-foreground"}>
      {getClaimsFootnote(owner)}
    </p>
  );
}

