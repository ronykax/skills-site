import { REPOSITORY_URL } from "./seo";

export const REPOSITORY_API_URL = REPOSITORY_URL.replace(
  "https://github.com/",
  "https://api.github.com/repos/"
);

const STAR_COUNT_STEP = 25;

const starCountFormat = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
  roundingMode: "floor",
});

export async function fetchStarCount(): Promise<number | null> {
  try {
    const response = await fetch(REPOSITORY_API_URL);
    if (!response.ok) {
      return null;
    }
    const { stargazers_count } = await response.json();
    return typeof stargazers_count === "number" ? stargazers_count : null;
  } catch {
    return null;
  }
}

export function formatStarCount(count: number) {
  if (count < STAR_COUNT_STEP) {
    return starCountFormat.format(count);
  }
  const milestone = Math.floor(count / STAR_COUNT_STEP) * STAR_COUNT_STEP;
  return `${starCountFormat.format(milestone)}+`;
}
