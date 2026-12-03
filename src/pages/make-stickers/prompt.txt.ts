import type { APIRoute } from "astro";
import { AGENT_PROMPT } from "../../components/make-stickers/prompt";

export const GET: APIRoute = () =>
  new Response(AGENT_PROMPT, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
