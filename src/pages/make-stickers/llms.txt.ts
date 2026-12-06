import type { APIRoute } from "astro";
import { PROMPT_TEXT_URL } from "../../components/make-stickers/prompt";
import { MAKE_STICKERS } from "../../components/make-stickers/skill";
import { publicUrl } from "../../origins";
import { skillLlmsTxt } from "../../seo";

export const GET: APIRoute = () =>
  skillLlmsTxt(MAKE_STICKERS, publicUrl("/make-stickers"), [
    { title: "Prompt to paste into your agent", url: PROMPT_TEXT_URL },
  ]);
