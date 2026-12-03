import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { INSTALL_COMMAND, REPOSITORY_URL, SITE_NAME } from "../seo";

export const GET: APIRoute = async () => {
  const skills = (await getCollection("skills")).sort((a, b) =>
    a.data.name.localeCompare(b.data.name)
  );

  const skillLines = skills
    .map(({ data }) => `- [${data.name}](${data.url}): ${data.description}`)
    .join("\n");

  return new Response(
    `# ${SITE_NAME}

> Free, open-source Agent Skills by Rony Kati (ronykax). Each skill is a folder of instructions and scripts that AI coding agents such as Claude Code, OpenAI Codex, Cursor, and GitHub Copilot load when a task calls for it.

Install a skill in a project with \`${INSTALL_COMMAND} --skill <skill-name>\`. Run the same command again to update it. All skills are licensed under Apache 2.0.

## Skills

${skillLines}

## Links

- [Source code on GitHub](${REPOSITORY_URL})
- [Rony Kati](https://ronykax.com)
- [Agent Skills format](https://agentskills.io)
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
};
