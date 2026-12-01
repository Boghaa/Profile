import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { openGuide } from "./MGGuide";

const EASE = [0.22, 1, 0.36, 1] as const;

const layers = {
  en: ["Interface", "Mobile", "AI", "Real-time", "APIs", "Data", "Infra"],
  ar: ["الواجهة", "الموبايل", "الذكاء الاصطناعي", "الوقت الحقيقي", "APIs", "البيانات", "البنية"],
};

export function Hero() {
  const { t, lang } = useI18n();
  const ar = lang === "ar";
  const reduce = useReducedMotion();
  const seq = (i: number) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay: 0.05 + i * 0.08, ease: EASE },
        };
  const pop = (i: number, x = 0) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1, y: 0, x: 0, scale: 1 } }
      : {
          initial: { opacity: 0, y: 30, x, scale: 0.94 },
          animate: { opacity: 1, y: 0, x: 0, scale: 1 },
          transition: { duration: 0.8, delay: 0.3 + i * 0.12, ease: EASE },
        };
  const [first, ...rest] = t.hero.title.split(" ");
  const lastWords = rest.slice(-2).join(" ");
  const middle = rest.slice(0, -2).join(" ");

  return (
    <section className="relative overflow-hidden bg-[color:var(--stage)] text-[color:var(--stage-fg)]">
      <div className="relative container-x pt-12 md:pt-20 pb-14 md:pb-20 grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6">
          <motion.div {...seq(0)} className="inline-flex items-center gap-2 rounded-full border border-[color:var(--stage-fg)]/15 bg-[color:var(--stage-fg)]/5 px-3 py-1.5">
            <span className="relative flex h-2 w-2">
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--cyan)]" />
            </span>
            <span className="text-xs font-medium tracking-wide">{t.hero.availability}</span>
          </motion.div>
          <p className="mt-5 text-lg font-semibold">{ar ? "مصطفى غزالة" : "Mostafa Ghazalah"} <span className="text-sm font-normal text-[color:var(--stage-muted)]" lang={ar ? "en" : "ar"}> · {ar ? "Mostafa Ghazalah" : "مصطفى غزالة"}</span></p>
          <motion.p {...seq(1)} className="mt-2 font-mono text-xs md:text-sm tracking-[0.18em] uppercase text-[color:var(--stage-muted)]">
            {ar ? "مهندس برمجيات Full-Stack أول · مستشار برمجيات" : "Senior Full-Stack Software Engineer · Software Consultant"}
          </motion.p>
          <motion.h1 {...seq(2)} className="mt-4 text-[2.5rem] leading-[1.02] md:text-7xl font-semibold tracking-tight">
            {first} {middle} <span className="relative whitespace-nowrap text-[color:var(--cyan)]">{lastWords}<svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 start-0 h-3 w-full"><path d="M2 9 C 50 2, 120 2, 198 7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg></span>
          </motion.h1>
          <motion.p {...seq(3)} className="mt-6 text-base md:text-lg text-[color:var(--stage-muted)] max-w-xl leading-relaxed">
            {t.hero.body}
          </motion.p>

          <motion.ul {...seq(4)} className="mt-7 flex flex-wrap gap-2" aria-label={ar ? "طبقات أعمل عليها" : "Layers I build across"}>
            {layers[lang].map((l, i) => (
              <li
                key={l}
                className="text-xs rounded-full border border-[color:var(--stage-fg)]/15 px-3 py-1.5 bg-[color:var(--stage-fg)]/[0.04]"

              >
                {l}
              </li>
            ))}
          </motion.ul>

          <motion.div {...seq(5)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/work" className="rounded-full bg-[color:var(--stage-fg)] text-[color:var(--stage)] px-6 py-3 text-sm font-semibold hover:opacity-90 transition">
              {t.hero.ctaWork} {ar ? "←" : "→"}
            </Link>
            <button onClick={openGuide} className="rounded-full border border-[color:var(--stage-fg)]/25 px-5 py-3 text-sm font-medium hover:border-[color:var(--stage-fg)] transition">
              {ar ? "اسأل MG" : "Ask MG"}
            </button>
            <a href="/Mostafa_Ghazalah_CV.pdf" download="Mostafa_Ghazalah_CV.pdf" className="px-2 py-3 text-sm font-medium underline underline-offset-4 text-[color:var(--stage-muted)] hover:text-[color:var(--stage-fg)]">
              {ar ? "تحميل السيرة الذاتية" : "Download CV"}
            </a>
          </motion.div>
        </div>

        {/* Composition: real product surfaces around the portrait */}
        <div className="lg:col-span-6 relative h-[440px] sm:h-[520px] md:h-[600px]">
          <motion.div {...pop(0)} className="absolute top-2 start-0 w-[78%] sm:w-[70%] rounded-xl border border-[color:var(--stage-fg)]/15 bg-[color:var(--stage-2)] overflow-hidden shadow-2xl">
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[color:var(--stage-fg)]/10">
              <span className="h-2 w-2 rounded-full bg-[color:var(--stage-fg)]/25" />
              <span className="h-2 w-2 rounded-full bg-[color:var(--stage-fg)]/25" />
              <span className="h-2 w-2 rounded-full bg-[color:var(--stage-fg)]/25" />
              <span className="ms-2 font-mono text-[10px] text-[color:var(--stage-muted)]">{ar ? "تطبيق ويب · React" : "Web app · React"}</span>
            </div>
            <img src="/projects/braces/web-ai-assistant.webp" alt={ar ? "واجهة مساعد ذكي" : "AI assistant web interface"} className="block w-full aspect-[16/10] object-cover object-top" fetchPriority="high" />
          </motion.div>

          <motion.div {...pop(1)} className="absolute bottom-0 start-[18%] sm:start-[22%] w-[46%] sm:w-[40%] rounded-2xl overflow-hidden border-4 border-[color:var(--stage-fg)]/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
            <img src="/profile/portrait.jpg" alt={ar ? "صورة مصطفى غزالة" : "Portrait of Mostafa Ghazalah"} className="block w-full aspect-[3/4] object-cover object-top" fetchPriority="high" />
          </motion.div>

          <motion.div {...pop(2)} className="absolute top-[18%] end-0 w-[30%] sm:w-[26%]">
            <div className="animate-float rounded-[1.6rem] border-[5px] border-[color:var(--stage-fg)]/85 bg-[color:var(--stage-2)] overflow-hidden shadow-2xl">
              <img src="/projects/sama/mobile-assistant.webp" alt={ar ? "مساعد سفر على الموبايل" : "Mobile travel assistant"} className="block w-full aspect-[860/1700] object-cover object-top" />
            </div>
          </motion.div>

          <motion.div {...pop(3)} className="absolute bottom-[12%] end-[2%] rounded-xl border border-[color:var(--stage-fg)]/15 bg-[color:var(--paper)] text-foreground rotate-[-3deg] px-3 py-2.5 shadow-xl">
            <div className="font-mono text-[10px] text-muted-foreground">{ar ? "تعاون لحظي" : "real-time"}</div>
            <div className="mt-1 flex items-center gap-2 text-xs font-medium">
              <span className="h-2 w-2 rounded-full bg-[color:var(--cyan)]" /> Socket.IO · LiveKit
            </div>
          </motion.div>

          <motion.div {...pop(4)} className="absolute top-[52%] start-0 rounded-xl border border-[color:var(--stage-fg)]/15 bg-[color:var(--paper)] text-foreground rotate-[2deg] px-3 py-2.5 shadow-xl hidden sm:block">
            <div className="font-mono text-[10px] text-muted-foreground">stack</div>
            <div className="mt-1 text-xs font-medium">React · TypeScript · Python · PostgreSQL</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
