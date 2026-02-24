import type { PortableTextBlock } from "@portabletext/react";

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  excerpt: string;
  featuredImage: SanityImage;
  category: "derecho" | "tecnologia-legal" | "producto" | "guias";
  author: string;
  publishedAt: string;
  body?: PortableTextBlock[];
}

export const CATEGORY_LABELS: Record<BlogPost["category"], string> = {
  derecho: "Derecho",
  "tecnologia-legal": "Tecnología Legal",
  producto: "Producto",
  guias: "Guías",
};
