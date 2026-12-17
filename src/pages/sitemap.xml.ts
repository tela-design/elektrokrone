import type { APIRoute } from "astro";
import { services } from "@/data/services";
import { site } from "@/data/site";

// alle öffentlichen seiten, inklusive der leistungsdetails
export const GET: APIRoute = () => {
  const staticPages = ["", "/dienstleistungen", "/ueberuns", "/galerie", "/kontakt", "/impressum", "/datenschutz"];
  const paths = [...staticPages, ...services.map((s) => `/dienstleistungen/${s.slug}`)];
  const urls = paths.map((path) => `<url>\n<loc>${site.url}${path}</loc>\n</url>`).join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
