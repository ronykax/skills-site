import { POSTHOG_KEY } from "astro:env/client";
import posthog from "posthog-js";

const page = location.pathname.split("/")[1] || "home";

posthog.init(POSTHOG_KEY, {
  api_host: "/ingest",
  ui_host: "https://us.posthog.com",
  defaults: "2026-08-30",
  autocapture: false,
  cookieless_mode: "on_reject",
  opt_out_capturing_by_default: true,
  disable_session_recording: page === "home",
  loaded: (client) => client.register({ site: "skills", page }),
});
