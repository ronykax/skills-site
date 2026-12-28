import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import matter from "gray-matter";
import { publicUrl, SKILLS_ORIGIN } from "./origins";

const REPO = "ronykax/skills";
// raw.githubusercontent.com caches a branch's files for ~5 minutes, so CI pins the pushed commit.
const REF = process.env.SKILLS_REF || "main";

const API_HEADERS: HeadersInit = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {};

interface GitHubEntry {
  name: string;
  type: string;
}

function canonicalHomepage(homepage: string) {
  const url = new URL(homepage);
  return url.origin === SKILLS_ORIGIN ? publicUrl(url.pathname).href : homepage;
}

async function fetchOk(url: string, headers?: HeadersInit): Promise<Response> {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GET ${url} failed: ${res.status} ${res.statusText}`);
  }
  return res;
}

async function loadSkills() {
  const res = await fetchOk(
    `https://api.github.com/repos/${REPO}/contents/skills?ref=${REF}`,
    API_HEADERS
  );
  const entries = (await res.json()) as GitHubEntry[];
  const folders = entries.filter((entry) => entry.type === "dir");

  return Promise.all(
    folders.map(async ({ name }) => {
      // raw.githubusercontent.com does not count against the GitHub API rate limit.
      const file = await fetchOk(
        `https://raw.githubusercontent.com/${REPO}/${REF}/skills/${name}/SKILL.md`
      );
      const { data } = matter(await file.text());
      return {
        id: name,
        ...data,
        shortDescription:
          data.metadata?.["short-description"] ?? data.description,
        url: data.metadata?.homepage
          ? canonicalHomepage(data.metadata.homepage)
          : `https://skills.sh/${REPO}/${name}`,
      };
    })
  );
}

const skills = defineCollection({
  loader: loadSkills,
  schema: z.object({
    name: z.string(),
    description: z.string(),
    shortDescription: z.string(),
    url: z.url(),
  }),
});

export const collections = { skills };
