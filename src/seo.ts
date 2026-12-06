import { publicUrl } from "./origins";

export const SITE_NAME = "Rony Kati's Agent Skills";
export const REPOSITORY_URL = "https://github.com/ronykax/skills";
export const INSTALL_COMMAND = "npx skills add ronykax/skills";

const LICENSE_URL = "https://www.apache.org/licenses/LICENSE-2.0";
const HTML_FILE = /(?:index)?\.html$/u;

const AUTHOR = {
  "@type": "Person",
  name: "Rony Kati",
  alternateName: "ronykax",
  url: "https://ronykax.com",
  sameAs: ["https://github.com/ronykax", "https://x.com/ronykax"],
};

export interface Faq {
  answer: string;
  question: string;
}

interface SkillPage {
  description: string;
  faqs: Faq[];
  image?: URL;
  name: string;
  page: URL;
}

export function canonicalUrl(pathname: string) {
  return publicUrl(pathname.replace(HTML_FILE, ""));
}

export function withoutCodeMarks(text: string) {
  return text.replaceAll("`", "");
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

export function skillSchema({
  name,
  description,
  page,
  image,
  faqs,
}: SkillPage) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name,
      description,
      url: page.href,
      image: image?.href,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Linux, Windows",
      license: LICENSE_URL,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: AUTHOR,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: withoutCodeMarks(faq.answer),
        },
      })),
    },
  ];
}
