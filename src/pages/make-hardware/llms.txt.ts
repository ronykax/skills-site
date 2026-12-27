import type { APIRoute } from "astro";
import { MAKE_HARDWARE } from "../../components/make-hardware/skill";
import { publicUrl } from "../../origins";
import { skillLlmsTxt } from "../../seo";

export const GET: APIRoute = () =>
  skillLlmsTxt(MAKE_HARDWARE, publicUrl("/make-hardware"));
