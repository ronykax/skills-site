import type { Skill } from "../../seo";
import { INSTALL_COMMAND } from "../../seo";

export const MAKE_STICKERS: Skill = {
  name: "make-stickers",
  title: "make-stickers ⋅ AI Agent Skill for Cute SVG Stickers",
  description:
    "make-stickers is a free Agent Skill that has your AI agent paint cute, hand-drawn SVG stickers for your site or app, all in one style so every set matches.",
  imageAlt:
    "Hand-painted SVG stickers of a bee, tulip, butterfly, ladybug, frog, and bird above a prompt that reads “/make-stickers for my garden app”.",
  requirements: "Python 3",
  faqs: [
    {
      question: "What is make-stickers?",
      answer:
        "An Agent Skill by Rony Kati that teaches your AI coding agent to paint cute SVG stickers in one hand-drawn style.",
    },
    {
      question: "How do I install make-stickers?",
      answer: `Run \`${INSTALL_COMMAND} --skill make-stickers\` in your project. Run it again to update.`,
    },
    {
      question: "Which AI agents work with make-stickers?",
      answer:
        "Any agent that supports Agent Skills, including Claude Code, Codex, Cursor, and GitHub Copilot.",
    },
    {
      question: "What do the stickers look like?",
      answer:
        "Chunky shapes, brush-like outlines, light from the top left, and one color family each. No borders, shadows, or text.",
    },
    {
      question: "Can I change the sticker style?",
      answer:
        "No. The style is fixed so every sticker matches. For icons in many styles, use draw-icons.",
    },
    {
      question: "Can the stickers match my brand colors?",
      answer:
        "Partly. The agent picks warm or cool colors from a fixed palette of 20, but it can't match exact hex values.",
    },
    {
      question: "What do I need to run make-stickers?",
      answer: "Python 3. The generator uses only the standard library.",
    },
    {
      question: "Does make-stickers add the stickers to my site?",
      answer:
        "Only if you ask. It adds them as decoration that never covers text or blocks clicks.",
    },
    {
      question: "Is make-stickers free?",
      answer:
        "Yes. It's free and open source under Apache 2.0, on GitHub at ronykax/skills.",
    },
  ],
};
