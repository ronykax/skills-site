export const SKILLS_ORIGIN = "https://skills.ronykax.com";

export const PAGE_ORIGINS: Record<string, string> = {
  "/make-stickers": "https://stickers.ronykax.com",
  "/draw-icons": "https://icons.ronykax.com",
  "/make-hardware": "https://hardware.ronykax.com",
};

export function publicUrl(path: string) {
  for (const [page, origin] of Object.entries(PAGE_ORIGINS)) {
    if (path === page || path.startsWith(`${page}/`)) {
      return new URL(path.slice(page.length) || "/", origin);
    }
  }
  return new URL(path, SKILLS_ORIGIN);
}
