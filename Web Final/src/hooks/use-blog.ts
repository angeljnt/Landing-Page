import { useQuery } from "@tanstack/react-query";
import { sanityClient } from "@/integrations/sanity/client";
import { POSTS_QUERY, POST_BY_SLUG_QUERY, RELATED_POSTS_QUERY } from "@/integrations/sanity/queries";
import type { BlogPost } from "@/integrations/sanity/types";

export function useBlogPosts() {
  return useQuery<BlogPost[]>({
    queryKey: ["blog", "posts"],
    queryFn: () => sanityClient.fetch<BlogPost[]>(POSTS_QUERY),
    staleTime: 1000 * 60 * 5,
  });
}

export function useBlogPost(slug: string) {
  return useQuery<BlogPost>({
    queryKey: ["blog", "post", slug],
    queryFn: () => sanityClient.fetch<BlogPost>(POST_BY_SLUG_QUERY, { slug }),
    staleTime: 1000 * 60 * 10,
    enabled: !!slug,
  });
}

export function useRelatedPosts(category: string, currentId: string) {
  return useQuery<BlogPost[]>({
    queryKey: ["blog", "related", category, currentId],
    queryFn: () =>
      sanityClient.fetch<BlogPost[]>(RELATED_POSTS_QUERY, { category, currentId }),
    staleTime: 1000 * 60 * 10,
    enabled: !!category && !!currentId,
  });
}
