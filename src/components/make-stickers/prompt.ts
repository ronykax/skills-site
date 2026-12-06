import { publicUrl } from "../../origins";

export const AGENT_PROMPT = `Install the make-stickers skill and use it to make stickers for this project.
- Install it: npx skills add ronykax/skills --skill make-stickers -y
- If the skill does not load in this session, read its SKILL.md and follow it.
- Follow its workflow. It tells you when to ask me about subjects and where to save the files.`;

export const PROMPT_TEXT_URL = publicUrl("/make-stickers/prompt.txt").href;
