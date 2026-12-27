import type { Skill } from "../../seo";
import { INSTALL_COMMAND } from "../../seo";
import type { GiantWordName } from "./giant-words";

interface Phase {
  detail: string;
  heading: string;
  id: string;
  summary: string;
  word: GiantWordName;
}

export const PHASES: Phase[] = [
  {
    id: "board",
    detail:
      "The agent picks the parts, designs the circuit board with tscircuit, and exports the files that a factory such as JLCPCB needs to make it.",
    word: "BOARD",
    heading: "Circuit board",
    summary: "Your agent picks the parts and lays out the circuit board.",
  },
  {
    id: "case",
    detail:
      "The agent models a case around the board with build123d and exports STL and STEP files for a home 3D printer or a printing service.",
    word: "CASE",
    heading: "3D-printed case",
    summary: "It models a case around the board, ready to 3D print.",
  },
  {
    id: "code",
    detail:
      "If the board has a programmable chip, the agent writes Arduino firmware for it and checks the pins against the circuit.",
    word: "CODE",
    heading: "Firmware",
    summary: "It writes the firmware, the program that runs the device.",
  },
  {
    id: "play",
    detail:
      "The agent builds an interactive 3D preview in the browser that acts like the real device, with working buttons and screens.",
    word: "PLAY",
    heading: "Interactive 3D preview",
    summary: "It builds a 3D preview that you can use. Try this one.",
  },
  {
    id: "build",
    detail:
      "The agent writes a PDF guide with prices, order settings, and illustrated assembly steps. The user needs a small screwdriver and does not solder.",
    word: "BUILD",
    heading: "Ordering and assembly guide",
    summary:
      "It writes a guide to order the parts and assemble them. No soldering.",
  },
];

export const MAKE_HARDWARE: Skill = {
  name: "make-hardware",
  title: "make-hardware ⋅ AI Agent Skill for Designing Electronic Devices",
  description:
    "make-hardware is a free Agent Skill that has your AI agent design a real electronic device: circuit board, 3D-printed case, firmware, and assembly guide.",
  imageAlt:
    "An exploded view of a handheld game console, showing its case, screen, and circuit board, above the prompt “/make-hardware a pocket game console” and in front of the words “Make hardware”.",
  requirements: "Node.js 22 or later, Python 3.12 to 3.14, uv, and arduino-cli",
  steps: PHASES.map(({ heading, detail }) => ({
    name: heading,
    text: detail,
  })),
  faqs: [
    {
      question: "What is make-hardware?",
      answer:
        "A free Agent Skill by Rony Kati that teaches your AI coding agent to design an electronic device: its circuit board, case, firmware, 3D preview, and assembly guide.",
    },
    {
      question: "How do I install make-hardware?",
      answer: `Run \`${INSTALL_COMMAND} --skill make-hardware\` in your project. Run it again to update.`,
    },
    {
      question: "Can AI design a real electronic device?",
      answer:
        "Yes. With make-hardware, an AI coding agent designs a circuit board that a factory can make, a case that you can 3D print, and the firmware that runs on the device.",
    },
    {
      question: "Do I need to know electronics?",
      answer:
        "No. You say what the device does, how it looks, and what it can cost. The agent chooses the parts, designs the board, and checks its own work.",
    },
    {
      question: "Do I need to solder?",
      answer:
        "No. The factory solders the parts to the board. You plug in the rest and close the case with a small screwdriver.",
    },
    {
      question: "How much does it cost to make a device?",
      answer:
        "The skill is free, and you pay the shops for the parts. For the handheld console on this page, the guide estimated about $220 in December 2026, with US delivery and a spare circuit board.",
    },
    {
      question: "Which devices can make-hardware design?",
      answer:
        "Small electronic gadgets, such as a handheld game console, a virtual pet, an offline music player, or a tiny digital camera.",
    },
    {
      question: "Can I try the device before I order it?",
      answer:
        "Yes. The agent builds a 3D preview in your browser. You can press the buttons, turn the knobs, and see the screen change as on the real device.",
    },
    {
      question: "Which files do I get?",
      answer:
        "Gerber files, a parts list, and part positions for the board. STL and STEP files for the case. Arduino firmware, an interactive 3D preview, and a PDF guide.",
    },
    {
      question: "Which tools does make-hardware use?",
      answer:
        "tscircuit for the circuit board, build123d for the case, Arduino for the firmware, and three.js for the 3D preview.",
    },
    {
      question: "Does the agent order the parts?",
      answer:
        "No. It never orders or pays. Its guide gives you the shops, files, settings, and prices, such as JLCPCB for the board and JLC3DP for the case.",
    },
    {
      question: "Which AI agents work with make-hardware?",
      answer:
        "Any agent that supports Agent Skills, including Claude Code, Codex, Cursor, and GitHub Copilot.",
    },
    {
      question: "What do I need to run make-hardware?",
      answer:
        "Node.js 22 or later, Python 3.12 to 3.14, uv, arduino-cli, and the tscircuit skill.",
    },
    {
      question: "Is make-hardware free?",
      answer:
        "Yes. It's free and open source under Apache 2.0, on GitHub at ronykax/skills.",
    },
  ],
};
