import type { PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/integrations/sanity/client";

export const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <figure className="my-10">
          <img
            src={urlFor(value).width(800).auto("format").url()}
            alt={value.alt || ""}
            loading="lazy"
            className="rounded-lg w-full"
          />
          {value.caption && (
            <figcaption className="text-center text-sm text-muted-foreground mt-3">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    code: ({ value }) => (
      <div className="my-8">
        {value.filename && (
          <div className="bg-muted px-4 py-2 rounded-t-lg text-xs font-mono text-muted-foreground border border-b-0 border-border">
            {value.filename}
          </div>
        )}
        <pre
          className={`bg-muted p-4 overflow-x-auto text-sm font-mono ${
            value.filename
              ? "rounded-b-lg border border-t-0 border-border"
              : "rounded-lg border border-border"
          }`}
        >
          <code>{value.code}</code>
        </pre>
      </div>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.href?.startsWith("http") ? "_blank" : undefined}
        rel={value?.href?.startsWith("http") ? "noopener noreferrer" : undefined}
        className="text-primary underline underline-offset-2 hover:text-primary/80"
      >
        {children}
      </a>
    ),
    code: ({ children }) => (
      <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
  },
  block: {
    h2: ({ children }) => (
      <h2 className="text-[1.625rem] sm:text-[1.75rem] font-bold text-foreground mt-12 mb-5 leading-tight">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl sm:text-[1.375rem] font-semibold text-foreground mt-10 mb-4 leading-snug">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg font-semibold text-foreground mt-8 mb-3 leading-snug">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary pl-5 my-8 italic text-muted-foreground text-[1.0625rem]">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="text-foreground/90 text-[1.0625rem] sm:text-lg leading-[1.7] mb-6">
        {children}
      </p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 mb-6 space-y-2.5 text-foreground/90 text-[1.0625rem] sm:text-lg leading-[1.7]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 mb-6 space-y-2.5 text-foreground/90 text-[1.0625rem] sm:text-lg leading-[1.7]">
        {children}
      </ol>
    ),
  },
};
