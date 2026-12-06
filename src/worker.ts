import { PAGE_ORIGINS, publicUrl, SKILLS_ORIGIN } from "./origins";

const API_HOST = "us.i.posthog.com";
const ASSET_HOST = "us-assets.i.posthog.com";
const PROXY_PREFIX = /^\/ingest/u;

const SKILLS_HOST = new URL(SKILLS_ORIGIN).host;
const PAGE_BY_HOST = new Map(
  Object.entries(PAGE_ORIGINS).map(([page, origin]) => [
    new URL(origin).host,
    page,
  ])
);

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

function proxyPostHog(request: Request, url: URL) {
  const path = url.pathname.replace(PROXY_PREFIX, "");
  const host = path.startsWith("/static/") ? ASSET_HOST : API_HOST;

  const proxied = new Request(`https://${host}${path}${url.search}`, request);
  proxied.headers.delete("cookie");
  proxied.headers.set(
    "X-Forwarded-For",
    request.headers.get("CF-Connecting-IP") ?? ""
  );
  return fetch(proxied);
}

export default {
  fetch(request: Request, env: Env) {
    const url = new URL(request.url);

    if (PROXY_PREFIX.test(url.pathname)) {
      return proxyPostHog(request, url);
    }

    const page = PAGE_BY_HOST.get(url.host);
    if (page) {
      url.pathname = url.pathname === "/" ? page : `${page}${url.pathname}`;
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.host === SKILLS_HOST) {
      const target = publicUrl(url.pathname);
      if (target.host !== SKILLS_HOST) {
        target.search = url.search;
        return Response.redirect(target, 301);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
