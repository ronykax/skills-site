import { publicUrl, SKILLS_ORIGIN } from "./origins";

export const SITE_NAME = "Rony Kati's Agent Skills";
export const REPOSITORY_URL = "https://github.com/ronykax/skills";
export const INSTALL_COMMAND = "npx skills add ronykax/skills";

const LICENSE_URL = "https://www.apache.org/licenses/LICENSE-2.0";
const HTML_FILE = /(?:index)?\.html$/u;

const AUTHOR = {
  "@type": "Person",
  "@id": "https://ronykax.com/#person",
  name: "Rony Kati",
  alternateName: "ronykax",
  url: "https://ronykax.com",
  sameAs: ["https://github.com/ronykax", "https://x.com/ronykax"],
};

export interface Faq {
  answer: string;
  question: string;
}

export interface Skill {
  description: string;
  faqs: Faq[];
  imageAlt: string;
  name: string;
  requirements: string;
  steps?: Step[];
  title: string;
}

interface Step {
  name: string;
  text: string;
}

interface Link {
  title: string;
  url: string;
}

export function canonicalUrl(pathname: string) {
  return publicUrl(pathname.replace(HTML_FILE, ""));
}

export function withoutCodeMarks(text: string) {
  return text.replaceAll("`", "");
}

export function skillSourceUrl(name: string) {
  return `${REPOSITORY_URL}/tree/main/skills/${name}`;
}

export function homeSchema(site: URL) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "ronykax/skills",
    url: site.href,
    author: AUTHOR,
  };
}

export function skillSchema(skill: Skill, page: URL, image: URL) {
  const ids = {
    website: `${page.origin}/#website`,
    webpage: `${page.href}#webpage`,
    breadcrumb: `${page.href}#breadcrumb`,
    software: `${page.href}#software`,
    faq: `${page.href}#faq`,
    howTo: `${page.href}#how-it-works`,
  };
  const author = { "@id": AUTHOR["@id"] };
  const sourceUrl = skillSourceUrl(skill.name);

  return {
    "@context": "https://schema.org",
    "@graph": [
      AUTHOR,
      {
        "@type": "WebSite",
        "@id": ids.website,
        name: skill.name,
        url: page.origin,
        inLanguage: "en",
        publisher: author,
      },
      {
        "@type": "WebPage",
        "@id": ids.webpage,
        name: skill.title,
        description: skill.description,
        url: page.href,
        inLanguage: "en",
        isPartOf: { "@id": ids.website },
        about: { "@id": ids.software },
        mainEntity: { "@id": ids.software },
        breadcrumb: { "@id": ids.breadcrumb },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: image.href,
          caption: skill.imageAlt,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": ids.breadcrumb,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "skills",
            item: `${SKILLS_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: skill.name,
            item: page.href,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": ids.software,
        name: skill.name,
        description: skill.description,
        url: page.href,
        image: image.href,
        applicationCategory: "DeveloperApplication",
        applicationSubCategory: "Agent Skill",
        operatingSystem: "macOS, Linux, Windows",
        softwareRequirements: skill.requirements,
        downloadUrl: sourceUrl,
        sameAs: [sourceUrl],
        license: LICENSE_URL,
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author,
        publisher: author,
        ...(skill.steps && {
          featureList: skill.steps.map(({ name }) => name),
        }),
      },
      ...(skill.steps
        ? [
            {
              "@type": "HowTo",
              "@id": ids.howTo,
              name: `How ${skill.name} works`,
              description: skill.description,
              isPartOf: { "@id": ids.webpage },
              step: skill.steps.map(({ name, text }, index) => ({
                "@type": "HowToStep",
                position: index + 1,
                name,
                text,
              })),
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        "@id": ids.faq,
        isPartOf: { "@id": ids.webpage },
        mainEntity: skill.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: withoutCodeMarks(faq.answer),
          },
        })),
      },
    ],
  };
}

export function skillLlmsTxt(skill: Skill, page: URL, extraLinks: Link[] = []) {
  const links: Link[] = [
    { title: `${skill.name} home page`, url: page.href },
    { title: "Source code and SKILL.md", url: skillSourceUrl(skill.name) },
    ...extraLinks,
    { title: "All skills by Rony Kati", url: `${SKILLS_ORIGIN}/llms.txt` },
    { title: "Agent Skills format", url: "https://agentskills.io" },
  ];

  const faqLines = skill.faqs
    .map(({ question, answer }) => `### ${question}\n\n${answer}`)
    .join("\n\n");

  const stepLines = skill.steps
    ?.map(({ name, text }, index) => `${index + 1}. **${name}:** ${text}`)
    .join("\n");

  const linkLines = links
    .map(({ title, url }) => `- [${title}](${url})`)
    .join("\n");

  return new Response(
    `# ${skill.name}

> ${skill.description}

Install it in a project with \`${INSTALL_COMMAND} --skill ${skill.name}\`. Run the same command again to update it. It needs ${skill.requirements}. It is made by Rony Kati (ronykax) and licensed under Apache 2.0.
${stepLines ? `\n## How it works\n\n${stepLines}\n` : ""}
## FAQ

${faqLines}

## Links

${linkLines}
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
}
