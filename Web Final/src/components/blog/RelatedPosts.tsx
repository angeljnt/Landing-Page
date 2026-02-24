import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { urlFor } from "@/integrations/sanity/client";
import { CATEGORY_LABELS } from "@/integrations/sanity/types";
import { estimateReadingTime } from "@/lib/reading-time";
import type { BlogPost } from "@/integrations/sanity/types";

interface RelatedPostsProps {
  posts: BlogPost[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-6">
        Artículos relacionados
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                    .width(400)
                    .height(220)
                    .auto("format")
                    .url()}
                  alt={post.featuredImage.alt || post.title}
                  loading="lazy"
                  className="w-full h-40 object-cover"
                />
              )}
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2 text-xs">
                  {CATEGORY_LABELS[post.category] || post.category}
                </Badge>
                <h3 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors mb-2">
                  {post.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <time dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString("es-VE", {
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  {post.body && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={11} aria-hidden="true" />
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
    </section>
  );
}
