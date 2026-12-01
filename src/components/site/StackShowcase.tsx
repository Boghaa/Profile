import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n/I18nProvider";
import { StaggerContainer, StaggerItem } from "@/components/motion/Motion";

type Tile = { slug: string; img: string; en: string; ar: string; tagEn: string; tagAr: string; span: string; mobile?: boolean };
const tiles: Tile[] = [
  { slug: "suits", img: "/projects/suits/pos.webp", en: "Web apps & dashboards", ar: "تطبيقات ويب ولوحات تحكم", tagEn: "React · TypeScript", tagAr: "React · TypeScript", span: "md:col-span-4 md:row-span-2" },
  { slug: "hr-platform", img: "/projects/hr/mobile-manager-home.webp", en: "Mobile apps", ar: "تطبيقات موبايل", tagEn: "Mobile UI · Manager journey", tagAr: "واجهة موبايل · رحلة المدير", span: "md:col-span-2 md:row-span-2", mobile: true },
  { slug: "braces", img: "/projects/braces/web-arabic-ai.webp", en: "AI assistants", ar: "مساعدات ذكية", tagEn: "LLM · SSE · agents", tagAr: "LLM · SSE · وكلاء", span: "md:col-span-3" },
  { slug: "sama", img: "/projects/sama/web-home.webp", en: "Public product sites", ar: "مواقع منتجات عامة", tagEn: "Bilingual · RTL", tagAr: "ثنائي اللغة · RTL", span: "md:col-span-3" },
];

export function StackShowcase() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  return (
    <section className="border-b rule">
      <div className="container-x py-20 md:py-28">
        <div className="max-w-3xl">
          <div className="label-mono">{ar ? "Full-Stack فعلًا" : "Full-stack, visibly"}</div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
            {ar ? "واجهات، موبايل، ذكاء اصطناعي — فوق أنظمة موثوقة." : <>Interfaces, mobile and AI — <span className="text-brand-gradient">on systems that hold.</span></>}
          </h2>
        </div>
        <StaggerContainer className="mt-10 grid gap-4 md:grid-cols-6 md:auto-rows-[220px]">
          {tiles.map((t) => (
            <StaggerItem key={t.slug} className={`${t.span} min-h-[240px]`}>
              <Link
                to="/work/$slug"
                params={{ slug: t.slug }}
                hash="screens"
                className="group relative block h-full overflow-hidden rounded-2xl border rule bg-[color:var(--stage)]"
              >
                <img
                  src={t.img}
                  alt={ar ? t.ar : t.en}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] ${t.mobile ? "object-center" : ""}`}
                />
                <div className="absolute inset-0 bg-linear-to-t from-[color:var(--stage)] via-[color:var(--stage)]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-[color:var(--stage-fg)]">
                  <div className="font-mono text-[11px] text-[color:var(--cyan)]">{ar ? t.tagAr : t.tagEn}</div>
                  <div className="mt-1 text-lg md:text-xl font-semibold tracking-tight flex items-center justify-between gap-2">
                    {ar ? t.ar : t.en}
                    <span className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{ar ? "←" : "→"}</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
