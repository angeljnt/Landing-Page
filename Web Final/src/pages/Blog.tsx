import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock } from "lucide-react";
import { useBlogPosts } from "@/hooks/use-blog";
import { urlFor } from "@/integrations/sanity/client";
import { CATEGORY_LABELS } from "@/integrations/sanity/types";
import { estimateReadingTime } from "@/lib/reading-time";

function BlogCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="h-48 w-full rounded-none" />
      <CardContent className="p-5 space-y-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-24" />
      </CardContent>
    </Card>
  );
}

const Blog = () => {
  const { data: posts, isLoading, error } = useBlogPosts();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 pt-24 pb-16 page-main" id="main-content">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl mb-12">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
                Blog
              </h1>
              <p className="text-lead text-muted-foreground">
                Artículos sobre derecho, tecnología legal y novedades de Venley.
              </p>
            </div>

            {error && (
              <div className="text-center py-16">
                <p className="text-destructive text-lg mb-2">
                  No pudimos cargar los artículos.
                </p>
                <p className="text-muted-foreground text-sm">
                  Intenta recargar la página.
                </p>
              </div>
            )}

            {isLoading && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <BlogCardSkeleton key={i} />
                ))}
              </div>
            )}

            {posts && posts.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <Link
                    key={post._id}
                    to={`/blog/${post.slug.current}`}
                    className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
                  >
                    <Card className="overflow-hidden h-full transition-shadow duration-200 group-hover:shadow-lg">
                      {post.featuredImage?.asset && (
                        <img
                          src={urlFor(post.featuredImage)
                            .width(600)
                            .height(340)
                            .auto("format")
                            .url()}
                          alt={post.featuredImage.alt || post.title}
                          loading="lazy"
                          className="w-full h-48 object-cover"
                        />
                      )}
                      <CardContent className="p-5">
                        <Badge variant="secondary" className="mb-3 text-xs">
                          {CATEGORY_LABELS[post.category] || post.category}
                        </Badge>
                        <h2 className="text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <time dateTime={post.publishedAt}>
                            {new Date(post.publishedAt).toLocaleDateString("es-VE", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </time>
                          {post.body && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock size={12} aria-hidden="true" />
                                {estimateReadingTime(post.body)} min
                              </span>
                            </>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}

            {posts && posts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">
                  Aún no hay artículos publicados. Vuelve pronto.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
