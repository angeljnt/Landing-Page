export const POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  featuredImage,
  category,
  author,
  publishedAt,
  body
}`;

export const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  excerpt,
  featuredImage,
  category,
  author,
  publishedAt,
  body
}`;

export const RELATED_POSTS_QUERY = `*[_type == "post" && category == $category && _id != $currentId] | order(publishedAt desc) [0...3] {
  _id,
  title,
  slug,
  excerpt,
  featuredImage,
  category,
  author,
  publishedAt,
  body
}`;
