const API_HOST = "us.i.posthog.com";
const ASSET_HOST = "us-assets.i.posthog.com";
const PROXY_PREFIX = /^\/ingest/u;

export default {
  fetch(request: Request) {
    const { pathname, search } = new URL(request.url);
    const path = pathname.replace(PROXY_PREFIX, "");
    const host = path.startsWith("/static/") ? ASSET_HOST : API_HOST;

    const proxied = new Request(`https://${host}${path}${search}`, request);
    proxied.headers.delete("cookie");
    proxied.headers.set(
      "X-Forwarded-For",
      request.headers.get("CF-Connecting-IP") ?? ""
    );
    return fetch(proxied);
  },
};
