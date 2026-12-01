/** Questions clients usually ask before starting, in English and Arabic. Keywords feed MG Guide. */
export type FaqItem = { id: string; q: { en: string; ar: string }; a: { en: string; ar: string }; keywords: string[] };

export const faq: FaqItem[] = [
  {
    id: "remote",
    q: { en: "Do you work remotely with clients outside Egypt?", ar: "هل تعمل عن بُعد مع عملاء خارج مصر؟" },
    a: { en: "Yes. I'm remote-first and have delivered for teams in Saudi Arabia, Iraq and Egypt. I overlap working hours with your team and keep progress visible through regular demos and written updates.", ar: "نعم. أعمل عن بُعد بشكل أساسي، واشتغلت مع فرق في السعودية والعراق ومصر. بنسّق ساعات عمل مشتركة مع فريقك، وبتشوف التقدم أول بأول من خلال عروض دورية وتحديثات مكتوبة." },
    keywords: ["remote", "timezone", "time zone", "abroad", "country", "عن بعد", "توقيت", "بلد", "خارج مصر", "اونلاين"],
  },
  {
    id: "start",
    q: { en: "How do we start working together?", ar: "إزاي نبدأ نشتغل مع بعض؟" },
    a: { en: "Send me a message on WhatsApp or email with a short description of the problem. We'll have a discovery call, then I send a clear scope with phases, deliverables and an estimate before any work starts.", ar: "ابعتلي رسالة على واتساب أو إيميل فيها وصف بسيط للمشكلة. بنعمل مكالمة نفهم فيها المطلوب، وبعدها بابعتلك نطاق شغل واضح فيه المراحل والمخرجات والتقدير قبل ما نبدأ أي حاجة." },
    keywords: ["start", "begin", "get started", "process", "next step", "contact", "نبدا", "ابدا", "البدايه", "خطوات", "تواصل معاك", "اكلمك"],
  },
  {
    id: "cost",
    q: { en: "How much does a project cost?", ar: "المشروع بيتكلف كام؟" },
    a: { en: "It depends on scope, integrations and timeline, so I don't quote blind. After the discovery call you get a written estimate — either a fixed price per phase or a monthly engagement, whichever fits the project better.", ar: "بيعتمد على حجم الشغل والتكاملات والمدة، فمش بدي سعر من غير ما أفهم. بعد مكالمة الفهم بتاخد تقدير مكتوب: يا سعر ثابت لكل مرحلة، يا تعاقد شهري، حسب الأنسب للمشروع." },
    keywords: ["price", "cost", "budget", "rate", "quote", "how much", "pricing", "سعر", "تكلفه", "تكلفة", "بكام", "ميزانيه", "فلوس", "كام"],
  },
  {
    id: "time",
    q: { en: "How long does it take to build?", ar: "المشروع بياخد وقت قد إيه؟" },
    a: { en: "I deliver in phases, so you see a working first version early instead of waiting for everything. The exact timeline is part of the written scope after discovery.", ar: "بسلّم على مراحل، فبتشوف نسخة أولى شغالة بدري بدل ما تستنى كل حاجة تخلص. المدة بالظبط بتتحدد في نطاق الشغل المكتوب بعد مكالمة الفهم." },
    keywords: ["how long", "duration", "deadline", "weeks", "months", "مده", "مدة", "وقت قد ايه", "امتى يخلص", "اسابيع", "شهور"],
  },
  {
    id: "scope",
    q: { en: "Do you handle frontend, backend and mobile — or only one part?", ar: "بتعمل الواجهة والباك إند والموبايل ولا جزء واحد بس؟" },
    a: { en: "The full product: web interfaces, mobile apps, APIs, databases, AI features, real-time features and deployment. You can also hire me for one layer if your team covers the rest.", ar: "المنتج كله: واجهات الويب، وتطبيقات الموبايل، والـ APIs، وقواعد البيانات، والذكاء الاصطناعي، والتواصل اللحظي، والنشر. وممكن تستعين بيا في جزء واحد لو فريقك عامل الباقي." },
    keywords: ["frontend", "backend", "both", "only", "whole", "end to end", "باك", "فرونت", "الاتنين", "كامل", "جزء"],
  },
  {
    id: "existing",
    q: { en: "Can you join our existing team or codebase?", ar: "ممكن تنضم لفريقنا أو تشتغل على مشروع موجود؟" },
    a: { en: "Yes. I start by reading the code and architecture, list risks and quick wins, then work inside your workflow — your repository, reviews and tools.", ar: "أكيد. ببدأ بقراية الكود والمعمارية، وبطلّع المخاطر والتحسينات السريعة، وبعدها بشتغل جوه طريقة شغلكم: نفس المستودع والمراجعات والأدوات." },
    keywords: ["existing", "codebase", "team", "legacy", "join", "موجود", "قائم", "فريقنا", "فريق", "انضم", "قديم"],
  },
  {
    id: "ai",
    q: { en: "Can you add AI to our product?", ar: "ممكن تضيف ذكاء اصطناعي لمنتجنا؟" },
    a: { en: "Yes — assistants, document and data workflows, and automation connected to your real systems, built with clear limits on what the AI can do and can see.", ar: "أيوه: مساعدات ذكية، وأتمتة للمستندات والبيانات، ومربوطة بأنظمتك الحقيقية، مع حدود واضحة للي الذكاء الاصطناعي يقدر يعمله ويشوفه." },
    keywords: ["add ai", "chatbot", "gpt", "integrate ai", "بوت", "شات بوت", "اضافه ذكاء"],
  },
  {
    id: "arabic",
    q: { en: "Do you build Arabic / RTL products?", ar: "بتعمل منتجات بالعربي ومن اليمين للشمال؟" },
    a: { en: "Yes. Bilingual Arabic/English interfaces with proper right-to-left layout are a regular part of my work — this site is one example.", ar: "أيوه. الواجهات العربي والإنجليزي مع اتجاه صحيح من اليمين للشمال جزء أساسي من شغلي، والموقع ده نفسه مثال." },
    keywords: ["arabic", "rtl", "bilingual", "عربي", "العربيه", "يمين", "لغتين"],
  },
  {
    id: "support",
    q: { en: "What happens after launch?", ar: "إيه اللي بيحصل بعد الإطلاق؟" },
    a: { en: "I help with deployment, monitoring and fixes, and we can agree on ongoing maintenance or a phase-two roadmap based on real usage.", ar: "بساعد في النشر والمتابعة وإصلاح المشاكل، وممكن نتفق على صيانة مستمرة أو مرحلة تانية مبنية على الاستخدام الحقيقي." },
    keywords: ["after launch", "support", "maintenance", "bugs", "دعم", "صيانه", "بعد الاطلاق", "بعد التسليم", "مشاكل"],
  },
  {
    id: "ownership",
    q: { en: "Who owns the code, and will you sign an NDA?", ar: "الكود ملك مين؟ وبتمضي اتفاقية سرية؟" },
    a: { en: "Ownership and confidentiality are agreed in writing before work starts, and I'm happy to sign an NDA.", ar: "الملكية والسرية بنتفق عليهم كتابةً قبل ما الشغل يبدأ، وعادي جدًا أمضي اتفاقية سرية (NDA)." },
    keywords: ["own", "ownership", "nda", "confidential", "ملكيه", "ملك مين", "سريه", "اتفاقيه"],
  },
  {
    id: "communication",
    q: { en: "How do we communicate during the project?", ar: "هنتواصل إزاي أثناء المشروع؟" },
    a: { en: "Whatever your team uses — WhatsApp, Slack, email or calls — with a regular demo of working software, not just status reports.", ar: "باللي فريقك متعود عليه: واتساب أو Slack أو إيميل أو مكالمات، مع عرض دوري لشغل شغال فعلًا، مش مجرد تقارير." },
    keywords: ["communicate", "communication", "updates", "meetings", "slack", "هنتواصل", "تحديثات", "اجتماعات", "متابعه"],
  },
];

const n = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");
/** Best FAQ match for a free-text question, or undefined. */
export function matchFaq(query: string): FaqItem | undefined {
  const q = n(query);
  let best: FaqItem | undefined;
  let score = 0;
  for (const f of faq) {
    const s = f.keywords.filter((k) => q.includes(n(k))).length + (n(f.q.en) === q || n(f.q.ar) === q ? 5 : 0);
    if (s > score) { score = s; best = f; }
  }
  return best;
}
