import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { PortableText } from "@portabletext/react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { useBlogPost, useRelatedPosts } from "@/hooks/use-blog";
import { urlFor } from "@/integrations/sanity/client";
import { portableTextComponents } from "@/components/blog/PortableTextComponents";
import { CATEGORY_LABELS } from "@/integrations/sanity/types";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { estimateReadingTime } from "@/lib/reading-time";

function BlogPostSkeleton() {
  return (
    <div className="max-w-[680px] mx-auto space-y-6">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-3/4" />
      <div className="flex gap-3">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-5 w-32" />
      </div>
      <Skeleton className="h-72 w-full rounded-lg" />
      <div className="space-y-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  );
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading, error } = useBlogPost(slug || "");
  const { data: relatedPosts } = useRelatedPosts(
    post?.category || "",
    post?._id || ""
  );

  const readingTime = post?.body ? estimateReadingTime(post.body) : null;
  const postUrl = post ? `https://www.venley.ai/blog/${post.slug.current}` : "";

  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} | Blog Venley`;

    const setMeta = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setMetaName = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMetaName("description", post.excerpt);
    setMeta("og:title", post.title);
    setMeta("og:description", post.excerpt);
    setMeta("og:type", "article");
    setMeta("og:url", `https://www.venley.ai/blog/${post.slug.current}`);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", post.title);
    setMeta("twitter:description", post.excerpt);

    if (post.featuredImage?.asset) {
      const ogImage = urlFor(post.featuredImage).width(1200).height(630).url();
      setMeta("og:image", ogImage);
      setMeta("twitter:image", ogImage);
    }

    const ldJson = document.createElement("script");
    ldJson.type = "application/ld+json";
    ldJson.id = "blog-post-ld";
    ldJson.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      author: { "@type": "Person", name: post.author },
      publisher: {
        "@type": "Organization",
        name: "Venley",
        url: "https://www.venley.ai",
      },
      mainEntityOfPage: `https://www.venley.ai/blog/${post.slug.current}`,
    });
    document.head.appendChild(ldJson);

    return () => {
      document.title = "Venley — Todo el derecho venezolano en un solo lugar";
      const existingLd = document.getElementById("blog-post-ld");
      if (existingLd) existingLd.remove();
    };
  }, [post]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {post && <ReadingProgressBar />}
      <Header />

      <main className="flex-1 pt-24 pb-16 page-main" id="main-content">
        {/* Back link - full container width aligned with header */}
        <div className="container mx-auto px-4 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            Volver al blog
          </Link>
        </div>

        {isLoading && (
          <div className="px-4 lg:px-8">
            <BlogPostSkeleton />
          </div>
        )}

        {error && (
          <div className="container mx-auto px-4 lg:px-8 text-center py-16">
            <p className="text-destructive text-lg mb-4">
              No pudimos cargar este artículo.
            </p>
            <Button variant="outline" asChild>
              <Link to="/blog">Volver al blog</Link>
            </Button>
          </div>
        )}

        {!isLoading && !error && !post && (
          <div className="container mx-auto px-4 lg:px-8 text-center py-16">
            <p className="text-foreground text-lg mb-4">
              Artículo no encontrado.
            </p>
            <Button variant="outline" asChild>
              <Link to="/blog">Volver al blog</Link>
            </Button>
          </div>
        )}

        {post && (
          <>
            {/* Article - centered single column, 680px optimal reading width */}
            <article className="max-w-[680px] mx-auto px-4 lg:px-8">
              <Badge variant="secondary" className="mb-4">
                {CATEGORY_LABELS[post.category] || post.category}
              </Badge>

              <h1 className="text-[1.75rem] sm:text-[2.25rem] font-bold text-foreground mb-5 leading-[1.15]">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-8">
                <span>{post.author}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("es-VE", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                {readingTime && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={14} aria-hidden="true" />
                      {readingTime} min de lectura
                    </span>
                  </>
                )}
              </div>

              {post.featuredImage?.asset && (
                <img
                  src={urlFor(post.featuredImage).width(1200).auto("format").url()}
                  alt={post.featuredImage.alt || post.title}
                  className="w-full rounded-lg mb-10"
                />
              )}

              {/* Body content */}
              {post.body && (
                <div className="max-w-none">
                  <PortableText
                    value={post.body}
                    components={portableTextComponents}
                  />
                </div>
              )}

              {/* Share buttons */}
              <div className="border-t border-border mt-12 pt-6">
                <ShareButtons
                  url={postUrl}
                  title={post.title}
                  excerpt={post.excerpt}
                />
              </div>

              {/* CTA */}
              <div className="mt-10 py-8 text-center">
                <p className="text-muted-foreground mb-4">
                  Descubre cómo Venley puede ayudarte
                </p>
                <Button variant="hero" size="lg" asChild>
                  <a
                    href="https://app.venley.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gap-2 no-underline"
                  >
                    Empieza gratis
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </article>

            {/* Related posts - full container width, below article */}
            {relatedPosts && relatedPosts.length > 0 && (
              <div className="container mx-auto px-4 lg:px-8 mt-16 pt-10 border-t border-border">
                <RelatedPosts posts={relatedPosts} />
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
