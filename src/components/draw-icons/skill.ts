import type { Skill } from "../../seo";
import { INSTALL_COMMAND } from "../../seo";

export const DRAW_ICONS: Skill = {
  name: "draw-icons",
  title: "draw-icons ⋅ AI Agent Skill for Custom SVG Icon Sets",
  description:
    "draw-icons is a free Agent Skill that has your AI agent draw custom SVG icon sets that match your product's style: pixel, duotone, hand-drawn, and more.",
  imageAlt:
    "draw-icons: an Agent Skill that draws your app's entire icon set, in any style, shown with outline, solid, duotone, and pixel icons.",
  requirements: "Node.js",
  faqs: [
    {
      question: "What is draw-icons?",
      answer:
        "An Agent Skill by Rony Kati that teaches your AI coding agent to draw custom SVG icons in your product's style.",
    },
    {
      question: "How do I install draw-icons?",
      answer: `Run \`${INSTALL_COMMAND} --skill draw-icons\` in your project. Run it again to update.`,
    },
    {
      question: "Which AI agents work with draw-icons?",
      answer:
        "Any agent that supports Agent Skills, including Claude Code, Codex, Cursor, and GitHub Copilot.",
    },
    {
      question: "What do I need to run draw-icons?",
      answer:
        "Node.js. The agent uses it to render each icon and check how it looks.",
    },
    {
      question: "Which icon styles can draw-icons make?",
      answer:
        "Outline, solid, duotone, pixel, hand-drawn, sketched, and more. Or name a mood, like playful, and it sets the rules.",
    },
    {
      question: "Can draw-icons replace my icon library?",
      answer:
        "Yes. It redraws icons from Lucide, Heroicons, Phosphor, and react-icons in your style, from scratch, and swaps them in.",
    },
    {
      question: "Is draw-icons free?",
      answer:
        "Yes. It's free and open source under Apache 2.0, on GitHub at ronykax/skills.",
    },
  ],
};
