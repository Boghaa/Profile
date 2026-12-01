import type { ProjectStatus, WorkLabel } from "./projects";

export const statusText: Record<ProjectStatus, { en: string; ar: string }> = {
  production: { en: "Production work", ar: "عمل في بيئة الإنتاج" },
  integrated: { en: "Integrated application", ar: "تطبيق متكامل" },
  tested: { en: "Tested features · staging", ar: "مزايا مُختبرة · بيئة تجريبية" },
  prototype: { en: "Frontend prototype", ar: "نموذج واجهة" },
  active: { en: "Active development", ar: "قيد التطوير" },
  rnd: { en: "Personal R&D", ar: "بحث وتطوير شخصي" },
};

export const labelText: Record<WorkLabel | "All", { en: string; ar: string }> = {
  All: { en: "All", ar: "الكل" },
  "Enterprise & ERP": { en: "Enterprise & ERP", ar: "أنظمة مؤسسية وERP" },
  SaaS: { en: "SaaS", ar: "SaaS" },
  "Full Stack": { en: "Full Stack", ar: "Full Stack" },
  "AI & Automation": { en: "AI & Automation", ar: "ذكاء اصطناعي وأتمتة" },
  "Real-Time": { en: "Real-Time", ar: "الوقت الحقيقي" },
  "Mobile & Desktop": { en: "Mobile & Desktop", ar: "موبايل وديسكتوب" },
  Infrastructure: { en: "Infrastructure", ar: "البنية التحتية" },
  "Business Systems": { en: "Business Systems", ar: "أنظمة الأعمال" },
  "UI/UX Prototypes": { en: "UI/UX Prototypes", ar: "نماذج UI/UX" },
};
