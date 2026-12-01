import { contact } from "@/data/navigation";

export const SITE_URL = "https://mostafa-ghazalah-portfolio.vercel.app";
export const PERSON_NAME = "Mostafa Ghazalah";
export const PERSON_NAME_AR = "مصطفى غزالة";
export const PERSON_ID = SITE_URL + "/#person";
export const PORTRAIT = SITE_URL + "/profile/portrait.jpg";
export const ROLE = "Senior Full-Stack Software Engineer & Software Consultant";

export function pageSEO(path: string, title: string, description: string, options: { lang?: "ar" | "en"; image?: string; home?: boolean } = {}) {
  const lang = options.lang ?? "en";
  const url = SITE_URL + path;
  const image = new URL(options.image || "/profile/portrait.jpg", SITE_URL).href;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: PERSON_NAME },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "Mostafa Ghazalah | مصطفى غزالة" },
      { property: "og:type", content: options.home ? "profile" : "website" },
      { property: "og:locale", content: lang === "ar" ? "ar_EG" : "en_US" },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: lang === "ar" ? PERSON_NAME_AR : PERSON_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(options.home ? [
        { rel: "alternate", hrefLang: "en", href: SITE_URL + "/" },
        { rel: "alternate", hrefLang: "ar", href: SITE_URL + "/ar" },
        { rel: "alternate", hrefLang: "x-default", href: SITE_URL + "/" },
      ] : []),
    ],
  };
}

export const homeSEO = (lang: "en" | "ar") => lang === "ar"
  ? pageSEO("/ar", "مصطفى غزالة | مهندس برمجيات Full-Stack أول ومستشار برمجيات", "مصطفى غزالة (Mostafa Ghazalah)، مهندس برمجيات متكاملة ومستشار برمجيات من مصر. خبرة في Python وNode.js وReact وOdoo والذكاء الاصطناعي ومعمارية الأنظمة وSaaS وDevOps.", { lang, home: true })
  : pageSEO("/", "Mostafa Ghazalah | Senior Full-Stack Engineer & Software Consultant", "Mostafa Ghazalah (مصطفى غزالة), senior full-stack software engineer and consultant in Egypt. Explore Python, Node.js, React, Odoo, AI agents, SaaS, architecture and DevOps case studies.", { lang, home: true });

export function profileSchema(lang: "en" | "ar") {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": SITE_URL + (lang === "ar" ? "/ar" : "/") + "#profile",
    url: SITE_URL + (lang === "ar" ? "/ar" : "/"),
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: lang === "ar" ? PERSON_NAME_AR : PERSON_NAME,
      alternateName: lang === "ar" ? PERSON_NAME : PERSON_NAME_AR,
      jobTitle: lang === "ar" ? "مهندس برمجيات متكاملة أول ومستشار برمجيات" : ROLE,
      url: SITE_URL + "/",
      image: PORTRAIT,
      sameAs: [contact.linkedin, contact.github],
      knowsAbout: ["Full-stack development", "Software architecture", "Python", "Node.js", "React", "TypeScript", "Odoo", "PostgreSQL", "AI agents", "SaaS", "DevOps"],
      description: lang === "ar" ? "مهندس برمجيات ومستشار تقني متخصص في هندسة التطبيقات ومعمارية الأنظمة والذكاء الاصطناعي." : "Software engineer and consultant working across full-stack applications, architecture, AI and enterprise systems.",
    },
  };
}
