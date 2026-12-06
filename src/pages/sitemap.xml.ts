import type { APIRoute } from "astro";
import { publicUrl } from "../origins";

const PAGE_FILE = /^\.\/(?<name>[^/]+)\.astro$/u;

const pagePaths = Object.keys(import.meta.glob("./*.astro"))
  .map((file) => file.match(PAGE_FILE)?.groups?.name)
  .filter((name) => name && name !== "404")
  .map((name) => (name === "index" ? "/" : `/${name}`));

export const GET: APIRoute = () => {
  const urls = pagePaths
    .map((path) => `  <url><loc>${publicUrl(path)}</loc></url>`)
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } }
  );
};
