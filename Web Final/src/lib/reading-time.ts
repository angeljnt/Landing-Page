import type { PortableTextBlock } from "@portabletext/react";

const WORDS_PER_MINUTE = 200;

function extractTextFromBlocks(blocks: PortableTextBlock[]): string {
  return blocks
    .map((block) => {
      if (block._type === "block" && Array.isArray(block.children)) {
        return block.children
          .map((child: any) => child.text || "")
          .join(" ");
      }
      return "";
    })
    .join(" ");
}

export function estimateReadingTime(body?: PortableTextBlock[]): number {
  if (!body || body.length === 0) return 1;
  const text = extractTextFromBlocks(body);
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}
