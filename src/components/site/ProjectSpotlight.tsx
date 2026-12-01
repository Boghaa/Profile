import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { projects } from "@/data/projects";
import { statusText } from "@/data/labels";

const ORDER = ["sama", "braces", "suits", "yar", "hr-platform", "aman", "dr-saif", "aredo", "awaid", "samawa"];
const DELAY = 5000;

/** Auto-rotating spotlight of real project screens on the home page. */
export function ProjectSpotlight() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const list = ORDER.flatMap((s) => projects.filter((p) => p.slug === s && (p.cover || p.gallery[0])));
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((n) => (n + 1) % list.length), DELAY);
    return () => clearInterval(id);
  }, [playing, list.length]);

  const go = (n: number) => {
    setPlaying(false);
    setI((n + list.length) % list.length);
  };
  const p = list[i];
  if (!p) return null;
  const img = p.cover || p.gallery[0];
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];

  return (
    <section className="container-x py-20 md:py-28" aria-roledescription="carousel" aria-label={ar ? "مشاريع مختارة" : "Featured projects"}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="label-mono">{ar ? "مشاريع حقيقية" : "Real projects"}</div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">{ar ? "مشاريعي، شاشة بشاشة." : "My projects, screen by screen."}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => go(i - 1)} aria-label={ar ? "المشروع السابق" : "Previous project"} className="h-10 w-10 rounded-full border rule hover:border-foreground">{ar ? "→" : "←"}</button>
          <button type="button" onClick={() => setPlaying((v) => !v)} className="h-10 rounded-full border rule px-4 text-sm hover:border-foreground">
            {playing ? (ar ? "إيقاف" : "Pause") : (ar ? "تشغيل" : "Play")}
          </button>
          <button type="button" onClick={() => go(i + 1)} aria-label={ar ? "المشروع التالي" : "Next project"} className="h-10 w-10 rounded-full border rule hover:border-foreground">{ar ? "←" : "→"}</button>
        </div>
      </div>

      <div className="relative mt-10 h-[340px] sm:h-[460px] md:h-[540px] [perspective:1600px]">
        {/* side peeks */}
        {[prev, next].map((q, k) => (
          <button
            key={q.slug + k}
            type="button"
            onClick={() => go(i + (k ? 1 : -1))}
            aria-label={ar ? q.titleAr ?? q.title : q.title}
            className={`absolute top-10 hidden md:block w-[34%] h-[78%] rounded-2xl overflow-hidden border rule opacity-40 hover:opacity-70 transition ${k ? "end-0 [transform:rotateY(-18deg)]" : "start-0 [transform:rotateY(18deg)]"}`}
          >
            <img src={q.cover || q.gallery[0]} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
          </button>
        ))}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, rotateY: ar ? 25 : -25, x: ar ? -80 : 80, scale: 0.92 }}
            animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: ar ? -25 : 25, x: ar ? 80 : -80, scale: 0.92 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 start-0 end-0 md:start-[14%] md:end-[14%] rounded-2xl overflow-hidden border rule bg-[color:var(--paper-2)] shadow-2xl"
          >
            <Link to="/work/$slug" params={{ slug: p.slug }} className="group block h-full">
              <img src={img} alt={ar ? p.titleAr ?? p.title : p.title} className="h-full w-full object-cover object-top transition duration-[1200ms] group-hover:scale-[1.03]" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[color:var(--overlay)] to-transparent p-5 md:p-7 pt-24 text-[color:var(--overlay-fg)]">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="rounded-full border border-current/30 px-2 py-0.5">{p.number}</span>
                  <span className="rounded-full border border-current/30 px-2 py-0.5">{statusText[p.status][lang]}</span>
                </div>
                <h3 className="mt-3 text-2xl md:text-4xl font-semibold tracking-tight">{ar ? p.titleAr ?? p.title : p.title}</h3>
                <p className="mt-2 max-w-2xl text-sm md:text-base opacity-85 line-clamp-2">{ar ? p.summaryAr ?? p.summary : p.summary}</p>
                <span className="mt-4 inline-block text-sm font-medium underline underline-offset-4">{ar ? "افتح دراسة الحالة ←" : "Open case study →"}</span>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex gap-1.5" role="tablist" aria-label={ar ? "اختر مشروعًا" : "Choose a project"}>
        {list.map((q, n) => (
          <button
            key={q.slug}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-label={ar ? q.titleAr ?? q.title : q.title}
            onClick={() => go(n)}
            className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[color:var(--paper-2)] border rule"
          >
            {n === i && (
              <motion.span
                key={`${i}-${playing}`}
                className="absolute inset-y-0 start-0 bg-[color:var(--cobalt)]"
                initial={{ width: playing ? "0%" : "100%" }}
                animate={{ width: "100%" }}
                transition={{ duration: playing ? DELAY / 1000 : 0, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
