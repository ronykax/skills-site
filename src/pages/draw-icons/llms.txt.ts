import type { APIRoute } from "astro";
import { DRAW_ICONS } from "../../components/draw-icons/skill";
import { publicUrl } from "../../origins";
import { skillLlmsTxt } from "../../seo";

export const GET: APIRoute = () =>
  skillLlmsTxt(DRAW_ICONS, publicUrl("/draw-icons"));
