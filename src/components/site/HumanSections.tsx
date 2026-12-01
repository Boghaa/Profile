import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { SectionHeader } from "./SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/motion/Motion";

type Trait = { en: string; ar: string; evEn: string; evAr: string; slug?: string };
const traits: Trait[] = [
  { en: "Root-cause analysis", ar: "تحليل السبب الجذري", evEn: "Traced a valid JWT landing on the public DB instead of the tenant DB.", evAr: "تتبّع JWT صالح يصل إلى قاعدة البيانات العامة بدل قاعدة المستأجر.", slug: "healthcare-saas" },
  { en: "Decision-making under constraints", ar: "اتخاذ القرار تحت القيود", evEn: "Kept accounting as payment truth rather than marking invoices paid.", evAr: "الإبقاء على المحاسبة كمصدر لحقيقة الدفع بدل تعليم الفواتير كمدفوعة يدويًا.", slug: "awaid" },
  { en: "Ownership", ar: "تحمّل المسؤولية", evEn: "Enforced actor and cashbox ownership server-side for cross-shift rentals.", evAr: "فرض ملكية المستخدم والخزينة من الخادم في تأجير عبر الورديات.", slug: "suits" },
  { en: "Systems thinking", ar: "التفكير المنظومي", evEn: "Separated identity, events and media planes in a collaboration platform.", evAr: "فصل الهوية والأحداث والوسائط في منصة تعاون.", slug: "braces" },
  { en: "Product thinking", ar: "التفكير في المنتج", evEn: "Designed distinct Admin and Booking Employee journeys.", evAr: "تصميم رحلتين منفصلتين للمدير وموظف الحجز.", slug: "yar" },
  { en: "Mentoring & communication", ar: "التوجيه والتواصل", evEn: "Taught Python, reviewed code and defined API standards for teams.", evAr: "تدريس Python ومراجعة الكود وتحديد معايير API للفرق." },
];

const steps = {
  en: ["Discovery", "Business & system analysis", "Architecture", "Implementation", "Integration", "Validation", "Deployment", "Improvement"],
  ar: ["الاستكشاف", "تحليل الأعمال والنظام", "المعمارية", "التنفيذ", "التكامل", "التحقق", "النشر", "التحسين"],
};

export function SoftSkillsRnD() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const [open, setOpen] = useState(false);
  return (
    <section id="personal-rd" className="border-t rule scroll-mt-20">
      <div className="container-x py-24 md:py-32">
        <SectionHeader
          eyebrow={ar ? "المهارات الشخصية والبحث والتطوير" : "Soft Skills & Personal R&D"}
          title={ar ? "كيف أفكر عندما تصبح المشكلة غير مألوفة." : "How I think when a problem gets unfamiliar."}
          description={ar ? "كل سمة مرتبطة بتحدٍّ حقيقي في مشروع." : "Each trait is tied to a real project challenge."}
        />
        <StaggerContainer className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {traits.map((t) => (
            <StaggerItem key={t.en} className="rounded-xl border rule bg-[color:var(--paper-2)] p-5">
              <div className="font-semibold tracking-tight">{ar ? t.ar : t.en}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{ar ? t.evAr : t.evEn}</p>
              {t.slug && (
                <Link to="/work/$slug" params={{ slug: t.slug }} className="mt-3 inline-block text-xs font-mono text-[color:var(--cobalt)] hover:underline">
                  {ar ? "استكشف الرحلة ←" : "Explore journey →"}
                </Link>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>
        <div className="mt-10 rounded-xl border rule p-6 md:p-8">
          <div className="label-mono">{ar ? "بحث شخصي · ليس خدمة تجارية" : "Personal research · not a commercial service"}</div>
          <h3 className="mt-2 text-xl md:text-2xl font-semibold tracking-tight">Silkroad Next Generation</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">
            {ar
              ? "مشروع تعلّم ذاتي لإعادة هندسة عميل وخادم لعبة قديمة بمعمارية حديثة مع الحفاظ على السلوك الأصلي — تمرين على المثابرة والتفكير المنظومي وحل المشكلات المعقدة."
              : "A self-directed project re-engineering a legacy game client and server with modern architecture while preserving original behaviour — practice in perseverance, systems thinking and solving unfamiliar problems."}
          </p>
          <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-4 text-sm underline underline-offset-4">
            {open ? (ar ? "إخفاء التفاصيل الهندسية" : "Hide engineering detail") : ar ? "عرض التفاصيل الهندسية" : "Show engineering detail"}
          </button>
          {open && (
            <ul className="mt-4 space-y-1.5 text-sm text-foreground/85">
              <li>· Node.js, TypeScript, Babylon.js, WebSocket, SQLite</li>
              <li>· {ar ? "اختبار خمس مدن في عملية Node واحدة مع SQLite مشتركة" : "Five city contexts tested in one Node process with shared SQLite"}</li>
              <li>· {ar ? "29 نوفمبر 2026: 36 مجموعة اختبار، 345 ناجحًا، 15 متجاوزًا، 0 فاشل" : "29 Nov 2026 checkpoint: 36 suites, 345 passing, 15 skipped, 0 failed"}</li>
              <li>· {ar ? "بحث نشط، غير جاهز للإصدار؛ لا ادعاء بملكية حقوق اللعبة الأصلية" : "Active R&D, not release-ready; no claim to the original game IP"}</li>
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export function Consulting() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  return (
    <section id="consulting" className="border-t rule bg-[color:var(--paper-2)] scroll-mt-20">
      <div className="container-x py-24 md:py-32 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHeader
            eyebrow={ar ? "الاستشارات" : "Consulting"}
            title={ar ? "أساعد الشركات على بناء أنظمتها أو تحديثها." : "I help businesses build or modernize their systems."}
            description={ar ? "منصات ERP وSaaS، تكاملات وأتمتة، تطبيقات ويب وموبايل، وبنية تشغيلية موثوقة." : "ERP and SaaS platforms, integrations and automation, web and mobile apps, and reliable infrastructure."}
          />
        </div>
        <ol className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {steps[lang].map((s, i) => (
            <li key={s} className="rounded-lg border rule bg-[color:var(--paper)] p-4">
              <div className="font-mono text-xs text-[color:var(--cobalt)]">{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-2 text-sm font-medium">{s}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
