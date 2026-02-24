import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "2jt07x4z",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});

const SITE_URL = "https://www.venley.ai";

const staticPages = [
  { loc: "/", changefreq: "weekly", priority: "1.0" },
  { loc: "/productos", changefreq: "weekly", priority: "0.9" },
  { loc: "/productos/base-de-datos", changefreq: "weekly", priority: "0.8" },
  { loc: "/productos/tratados-convenios", changefreq: "weekly", priority: "0.8" },
  { loc: "/productos/chat-ia", changefreq: "weekly", priority: "0.8" },
  { loc: "/productos/colecciones", changefreq: "weekly", priority: "0.8" },
  { loc: "/bases-de-datos", changefreq: "weekly", priority: "0.9" },
  { loc: "/clientes/despachos", changefreq: "weekly", priority: "0.8" },
  { loc: "/clientes/empresas", changefreq: "weekly", priority: "0.8" },
  { loc: "/clientes/academia", changefreq: "weekly", priority: "0.8" },
  { loc: "/clientes/independiente", changefreq: "weekly", priority: "0.8" },
  { loc: "/precio", changefreq: "weekly", priority: "0.9" },
  { loc: "/preguntas-frecuentes", changefreq: "weekly", priority: "0.8" },
  { loc: "/blog", changefreq: "daily", priority: "0.8" },
  { loc: "/llm.html", changefreq: "monthly", priority: "0.5" },
  { loc: "/aviso-legal", changefreq: "yearly", priority: "0.2" },
  { loc: "/terminos-de-uso", changefreq: "yearly", priority: "0.2" },
  { loc: "/politicas-de-privacidad", changefreq: "yearly", priority: "0.2" },
  { loc: "/politicas-de-cookies", changefreq: "yearly", priority: "0.2" },
];

async function generateSitemap() {
  let posts = [];
  try {
    posts = await client.fetch(
      `*[_type == "post"] | order(publishedAt desc) { slug, publishedAt, _updatedAt }`
    );
  } catch (error) {
    console.warn("Sanity unavailable while generating sitemap. Continuing with static pages only.");
    posts = [];
  }

  const today = new Date().toISOString().split("T")[0];

  const staticEntries = staticPages
    .map(
      (page) => `  <url>
    <loc>${SITE_URL}${page.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
    )
    .join("\n");

  const postEntries = posts
    .map((post) => {
      const lastmod = (post._updatedAt || post.publishedAt || today).split("T")[0];
      return `  <url>
    <loc>${SITE_URL}/blog/${post.slug.current}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    })
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticEntries}
${postEntries}
</urlset>
`;

  const fs = await import("fs");
  fs.writeFileSync("public/sitemap.xml", sitemap);
  console.log(`Sitemap generated with ${staticPages.length} static pages and ${posts.length} blog posts.`);
}

generateSitemap().catch((err) => {
  console.error("Error generating sitemap:", err);
  process.exit(1);
});
