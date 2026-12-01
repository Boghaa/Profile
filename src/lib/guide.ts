import { matchFaq } from "@/data/faq";
import { projects, type Project, type WorkLabel } from "@/data/projects";

export type GuideLang = "en" | "ar";
export type GuideAction =
  | { kind: "project"; slug: string; label: string; section?: "screens" }
  | { kind: "route"; to: "/work" | "/about" | "/architecture" | "/"; label: string; hash?: string }
  | { kind: "cv"; label: string };
export type GuideAnswer = { text: string; actions: GuideAction[]; followUps: string[]; confident: boolean };

type Intent = { id: string; aliases: string[]; labels?: WorkLabel[]; slugs?: string[] };

// Arabic + English keyword aliases mapped to intents backed by project data.
const intents: Intent[] = [
  { id: "hire", aliases: ["hire", "hiring", "recruit", "job", "role", "توظيف", "وظيفة", "تعيين", "مهندس"] },
  { id: "consult", aliases: ["consult", "consultant", "consulting", "advice", "استشارة", "استشاري", "مستشار"] },
  { id: "ai", aliases: ["ai", "llm", "groq", "agent", "assistant", "automation", "whatsapp", "ذكاء", "اصطناعي", "أتمتة", "اتمتة", "واتساب", "مساعد"], labels: ["AI & Automation"] },
  { id: "saas", aliases: ["saas", "tenant", "multi-tenant", "erp", "odoo", "enterprise", "crm", "accounting", "مؤسسي", "مستأجر", "محاسبة", "أودو"], labels: ["SaaS", "Enterprise & ERP"] },
  { id: "realtime", aliases: ["real-time", "realtime", "websocket", "socket", "livekit", "meeting", "video", "chat", "لحظي", "الوقت الحقيقي", "اجتماع", "فيديو"], labels: ["Real-Time"] },
  { id: "mobile", aliases: ["mobile", "app", "react native", "expo", "desktop", "tauri", "windows", "موبايل", "تطبيق", "جوال", "ديسكتوب"], labels: ["Mobile & Desktop"] },
  { id: "fullstack", aliases: ["full-stack", "fullstack", "full stack", "react", "frontend", "typescript", "tanstack", "واجهة", "فرونت"], labels: ["Full Stack"] },
  { id: "infra", aliases: ["infra", "infrastructure", "linux", "nginx", "devops", "server", "security", "بنية", "سيرفر", "خادم", "أمان", "لينكس"], labels: ["Infrastructure"] },
  { id: "health", aliases: ["health", "clinic", "medical", "doctor", "patient", "عيادة", "طبي", "طبيب", "مريض", "صحي"], slugs: ["healthcare-saas", "dr-saif", "aredo"] },
  { id: "travel", aliases: ["travel", "tourism", "hotel", "booking", "سفر", "سياحة", "فندق", "حجز", "حجوزات"], slugs: ["sama", "yar"] },
  { id: "hr", aliases: ["hr", "attendance", "payroll", "leave", "موارد بشرية", "حضور", "رواتب", "إجازة"], slugs: ["hr-platform"] },
  { id: "retail", aliases: ["pos", "retail", "rental", "inventory", "manufacturing", "نقطة بيع", "تجزئة", "تأجير", "مخزون", "تصنيع"], slugs: ["rayan-pos", "suits", "aman"] },
  { id: "auction", aliases: ["auction", "yard", "towing", "مزاد", "ساحة", "سحب"], slugs: ["awaid"] },
  { id: "experience", aliases: ["experience", "career", "timeline", "worked", "خبرة", "خبرات", "مسيرة", "عمل سابق"] },
  { id: "cv", aliases: ["cv", "resume", "résumé", "السيرة", "سيرة ذاتية", "cv"] },
  { id: "rnd", aliases: ["game", "games", "hobby", "learning", "learn", "personal", "silkroad", "sng", "لعبة", "ألعاب", "هواية", "تعلم", "شخصي"] },
];

const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").trim();

export function matchIntents(query: string): string[] {
  const q = norm(query);
  return intents.filter((i) => i.aliases.some((a) => q.includes(norm(a)))).map((i) => i.id);
}

function scoreProject(p: Project, q: string, ids: string[]): number {
  let score = 0;
  for (const id of ids) {
    const intent = intents.find((i) => i.id === id);
    if (!intent) continue;
    if (intent.slugs?.includes(p.slug)) score += 5;
    if (intent.labels?.some((l) => p.labels.includes(l))) score += 3;
  }
  const hay = norm([p.title, p.titleAr ?? "", p.subtitle, p.techStack.join(" ")].join(" "));
  for (const w of q.split(/\s+/).filter((w) => w.length > 2)) if (hay.includes(w)) score += 2;
  // Prefer verified engineering over UI prototypes when relevance ties.
  if (p.status !== "prototype") score += 0.5;
  return score;
}

export function answer(query: string, lang: GuideLang, routeSlug?: string): GuideAnswer {
  const ar = lang === "ar";
  const q = norm(query);
  const ids = matchIntents(query);
  const title = (p: Project) => (ar && p.titleAr) || p.title;

  const f = matchFaq(query);
  if (f) {
    return {
      text: f.a[lang],
      actions: [{ kind: "route", to: "/", hash: "contact", label: ar ? "تواصل مع مصطفى" : "Contact Mostafa" }, { kind: "route", to: "/", hash: "faq", label: ar ? "كل الأسئلة" : "All questions" }],
      followUps: ar ? ["المشروع بيتكلف كام؟", "إزاي نبدأ نشتغل مع بعض؟"] : ["How much does a project cost?", "How do we start working together?"],
      confident: true,
    };
  }

  if (ids.includes("cv")) {
    return { text: ar ? "يمكنك تحميل السيرة الذاتية الحالية مباشرة." : "You can download the current CV directly.", actions: [{ kind: "cv", label: ar ? "تحميل السيرة الذاتية" : "Download CV" }], followUps: [ar ? "عرض الخبرات" : "View experience"], confident: true };
  }
  if (ids.includes("rnd")) {
    return {
      text: ar
        ? "التعلم الذاتي يظهر في قسم المهارات الشخصية والبحث والتطوير، ومنه قصة SNG: إعادة هندسة عميل وخادم لعبة قديمة كمشروع بحث شخصي — ليست خدمة تجارية."
        : "Self-directed learning lives under Soft Skills & Personal R&D — including the SNG story: re-engineering a legacy game client/server as personal research, not a commercial service.",
      actions: [{ kind: "route", to: "/", hash: "personal-rd", label: ar ? "المهارات الشخصية والبحث" : "Soft Skills & Personal R&D" }],
      followUps: [ar ? "مهارات حل المشكلات" : "Problem-solving examples"],
      confident: true,
    };
  }
  if (ids.includes("experience") && ids.length === 1) {
    return { text: ar ? "المسيرة تمتد من التدريس والبنية التحتية إلى أنظمة ERP وSaaS ومنصات Full-Stack عن بُعد لعملاء في السعودية والعراق ومصر." : "The timeline runs from teaching and infrastructure to remote ERP, SaaS and full-stack platform work for teams in Saudi Arabia, Iraq and Egypt.", actions: [{ kind: "route", to: "/", hash: "experience", label: ar ? "عرض الخبرات" : "View experience" }, { kind: "cv", label: ar ? "تحميل السيرة" : "Download CV" }], followUps: [ar ? "أنظمة SaaS وERP" : "SaaS and ERP"], confident: true };
  }

  const ranked = projects
    .map((p) => ({ p, s: scoreProject(p, q, ids) }))
    .filter((x) => x.s >= 2)
    .sort((a, b) => b.s - a.s)
    .slice(0, 3);

  if (ranked.length === 0) {
    const current = routeSlug ? projects.find((p) => p.slug === routeSlug) : undefined;
    if (ids.includes("hire") || ids.includes("consult")) {
      return {
        text: ids.includes("consult")
          ? ar ? "في الاستشارات أعمل على التحليل والمعمارية والتنفيذ والتكامل والتحقق. ما نوع النظام الذي تفكر فيه؟" : "Consulting covers discovery, architecture, implementation, integration and validation. What kind of system are you planning?"
          : ar ? "مصطفى مهندس برمجيات Full-Stack أول ومستشار برمجيات، يعمل عن بُعد. أي مجال يهمك أكثر؟" : "Mostafa is a remote-first Senior Full-Stack Software Engineer & Software Consultant. Which area matters most for your role?",
        actions: [{ kind: "route", to: "/work", label: ar ? "كل الأعمال" : "All work" }, { kind: "cv", label: ar ? "تحميل السيرة" : "Download CV" }],
        followUps: ar ? ["الذكاء الاصطناعي والأتمتة", "SaaS وERP", "الوقت الحقيقي"] : ["AI and automation", "SaaS and ERP", "Real-time collaboration"],
        confident: true,
      };
    }
    return {
      text: current
        ? ar ? `لم أجد دليلًا محددًا لهذا السؤال. أنت تتصفح ${title(current)} — هل تريد رؤية الشاشات أو المعمارية؟` : `I don't have specific evidence for that. You're viewing ${title(current)} — want its screens or architecture?`
        : ar ? "لا أملك معلومات موثّقة عن ذلك في هذا الموقع. جرّب السؤال عن مجال مثل الذكاء الاصطناعي أو SaaS أو الموبايل." : "I don't have verified information about that on this site. Try asking about an area such as AI, SaaS or mobile.",
      actions: current ? [{ kind: "project", slug: current.slug, section: "screens", label: ar ? "عرض الشاشات" : "View screens" }] : [{ kind: "route", to: "/work", label: ar ? "كل الأعمال" : "All work" }],
      followUps: ar ? ["أنظمة Full-Stack", "الموبايل والديسكتوب"] : ["Full-stack systems", "Mobile and desktop"],
      confident: false,
    };
  }

  const names = ranked.map((r) => title(r.p)).join(ar ? "، " : ", ");
  const proto = ranked.some((r) => r.p.status === "prototype");
  const text =
    (ar ? `الأقرب لسؤالك: ${names}.` : `Most relevant to your question: ${names}.`) +
    (proto ? (ar ? " بعضها نماذج واجهة ببيانات تجريبية." : " Some are UI prototypes with sample data.") : "");
  return {
    text,
    actions: ranked.map((r) => ({ kind: "project" as const, slug: r.p.slug, label: title(r.p) })),
    followUps: ar ? ["عرض الخبرات", "تحميل السيرة الذاتية"] : ["View experience", "View CV"],
    confident: true,
  };
}
