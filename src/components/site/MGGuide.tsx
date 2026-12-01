import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { answer, type GuideAnswer, type GuideAction } from "@/lib/guide";
import { MGBot } from "./MGBot";

const jokes = {
  en: [
    "I'm a portfolio guide, not a code reviewer. Ask me about the engineering journeys! 😄",
    "Psst… I know where the good case studies are.",
    "I don't drink coffee. Mostafa drinks enough for both of us. ☕",
    "Ask me anything — except to center a div on the first try.",
    "Bug-free since… let me check the logs. 🐛",
    "Looking for a full-stack engineer? You're on the right page.",
  ],
  ar: [
    "أنا دليلك للمشاريع والرحلات الهندسية، اسألني عن أي مشروع! 😄",
    "بقولك إيه… أنا عارف فين أحلى المشاريع.",
    "أنا مبشربش قهوة، مصطفى بيشرب عننا إحنا الاتنين ☕",
    "اسألني أي حاجة… إلا توسيط div من أول مرة.",
    "مفيش باجز… استنى أراجع الـ logs 🐛",
    "بتدوّر على مهندس Full-Stack؟ إنت في المكان الصح.",
  ],
};
const isJoke = (q: string) => /joke|funny|laugh|نكت|نكته|نكتة|ضحك|هزار/i.test(q);

type Msg = { from: "user" | "guide"; text: string; a?: GuideAnswer };

export const openGuide = () => window.dispatchEvent(new Event("mg-guide:open"));

export function MGGuide() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const [spot, setSpot] = useState<{ edge: "top" | "left" | "right"; pos: number }>({ edge: "left", pos: 50 });
  const [chatty, setChatty] = useState(false);
  const [talking, setTalking] = useState(false);
  const { location } = useRouterState();
  const routeSlug = location.pathname.startsWith("/work/") ? location.pathname.split("/")[2] : undefined;

  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener("mg-guide:open", h);
    return () => window.removeEventListener("mg-guide:open", h);
  }, []);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  // Mascot speech bubble: off for reduced motion, stoppable with its close button.
  useEffect(() => {
    setChatty(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!chatty || open) return;
    let i = Math.floor(Math.random() * jokes.en.length);
    const show = () => {
      const edges = ["top", "left", "right"] as const;
      setSpot({ edge: edges[Math.floor(Math.random() * 3)], pos: 25 + Math.random() * 45 });
      setBubble(jokes[lang][i % jokes[lang].length]);
      i++;
      setTimeout(() => setBubble(null), 6000);
    };
    const first = setTimeout(show, 4000);
    const id = setInterval(show, 20000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
      setBubble(null);
    };
  }, [chatty, open, lang]);
  const talk = () => {
    setTalking(true);
    setTimeout(() => setTalking(false), 1200);
  };

  const quick = ar
    ? ["قولّي نكتة 😄", "المشروع بيتكلف كام؟", "إزاي نبدأ نشتغل مع بعض؟", "توظيف مهندس برمجيات", "البحث عن مستشار برمجيات", "أنظمة Full-Stack", "الذكاء الاصطناعي والأتمتة", "SaaS وERP", "التعاون في الوقت الحقيقي", "الموبايل والديسكتوب", "عرض الخبرات", "عرض السيرة الذاتية"]
    : ["Tell me a joke 😄", "How much does a project cost?", "How do we start working together?", "Hiring a software engineer", "Find a software consultant", "Explore full-stack systems", "AI and automation", "SaaS and ERP", "Real-time collaboration", "Mobile and desktop", "View experience", "View CV"];

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    talk();
    if (isJoke(text)) {
      const j = jokes[lang][Math.floor(Math.random() * jokes[lang].length)];
      setMsgs((m) => [...m, { from: "user", text }, { from: "guide", text: j }]);
      setInput("");
      return;
    }
    const a = answer(text, lang, routeSlug);
    setMsgs((m) => [...m, { from: "user", text }, { from: "guide", text: a.text, a }]);
    setInput("");
  };

  const renderAction = (act: GuideAction, i: number) => {
    const cls = "text-xs rounded-full border border-[color:var(--cobalt)]/40 text-[color:var(--cobalt)] px-3 py-1 hover:bg-[color:var(--cobalt)]/10";
    if (act.kind === "cv")
      return <a key={i} href="/Mostafa_Ghazalah_CV.pdf" download="Mostafa_Ghazalah_CV.pdf" className={cls}>{act.label}</a>;
    if (act.kind === "project")
      return (
        <Link key={i} to="/work/$slug" params={{ slug: act.slug }} hash={act.section} onClick={() => setOpen(false)} className={cls}>
          {act.label} {ar ? "←" : "→"}
        </Link>
      );
    return (
      <Link key={i} to={act.to} hash={act.hash} onClick={() => setOpen(false)} className={cls}>
        {act.label}
      </Link>
    );
  };

  return (
    <>
      {/* Robot that pops in from a random screen edge with a joke */}
      <AnimatePresence>
        {bubble && !open && (
          <motion.div
            key={bubble}
            initial={spot.edge === "top" ? { y: -400 } : { x: spot.edge === "left" ? "-110%" : "110%" }}
            animate={{ x: 0, y: 0 }}
            exit={spot.edge === "top" ? { y: -400 } : { x: spot.edge === "left" ? "-110%" : "110%" }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className={`fixed z-[65] flex items-start gap-2 ${spot.edge === "top" ? "top-16 flex-col items-center" : spot.edge === "left" ? "left-0" : "right-0 flex-row-reverse"}`}
            style={spot.edge === "top" ? { left: `${spot.pos}%` } : { top: `${spot.pos}%` }}
          >
            <button
              type="button"
              onClick={() => { setOpen(true); talk(); }}
              aria-label={ar ? "افتح MG Guide" : "Open MG Guide"}
              className={spot.edge === "left" ? "-ms-3 rotate-[12deg]" : spot.edge === "right" ? "-me-3 -rotate-[12deg]" : ""}
            >
              <MGBot size={84} full wave talking />
            </button>
            <div role="status" className="relative mt-3 max-w-[220px] rounded-2xl border rule bg-[color:var(--paper)] px-3 py-2 pe-7 text-xs leading-relaxed shadow-lg">
              {bubble}
              <button
                type="button"
                onClick={() => { setChatty(false); setBubble(null); }}
                aria-label={ar ? "إيقاف رسائل البوت" : "Stop bot messages"}
                className="absolute top-1 end-1 h-5 w-5 rounded-full text-[10px] text-muted-foreground hover:text-foreground"
              >✕</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="fixed bottom-4 end-4 z-[70] flex flex-col items-end gap-2">
        <motion.button
          onClick={() => { setOpen((v) => !v); talk(); }}
          aria-expanded={open}
          aria-controls="mg-guide"
          aria-label={ar ? "افتح MG Guide" : "Open MG Guide"}
          whileHover={reduce ? undefined : { scale: 1.06, rotate: -3 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
          className="flex items-center gap-1.5 rounded-full border rule bg-[color:var(--paper)] ps-1 pe-4 py-1 shadow-lg"
        >
          <MGBot size={44} talking={talking} />
          <span className="text-sm font-medium">{ar ? "اسأل MG" : "Ask MG"}</span>
        </motion.button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.section
            id="mg-guide"
            role="dialog"
            aria-label="MG Guide"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed z-[75] bottom-20 end-3 start-3 sm:start-auto sm:w-[400px] max-h-[min(640px,calc(100vh-7rem))] flex flex-col rounded-2xl border rule bg-[color:var(--paper)] shadow-2xl overflow-hidden"
          >
            <header className="flex items-center gap-3 px-4 py-3 border-b rule">
              <MGBot size={40} talking={talking} />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold">MG Guide</div>
                <div className="label-mono truncate">{ar ? "دليل محلي مبني على بيانات الموقع" : "Local guide grounded in site data"}</div>
              </div>
              {msgs.length > 0 && (
                <button onClick={() => setMsgs([])} className="text-xs text-muted-foreground hover:text-foreground">
                  {ar ? "مسح" : "Clear"}
                </button>
              )}
              <button onClick={() => setOpen(false)} aria-label={ar ? "إغلاق" : "Close"} className="h-8 w-8 rounded-full hover:bg-[color:var(--paper-2)]">✕</button>
            </header>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" aria-live="polite">
              <p className="text-sm leading-relaxed">
                {ar ? "أهلًا! أنا MG، البوت الرسمي لمصطفى (ومن غير مرتب 😅). تحب أفرّجك على إيه؟" : "Hey! I'm MG, Mostafa's official bot (unpaid, sadly 😅). What would you like to explore?"}
              </p>
              {msgs.length === 0 && (
                <div className="flex flex-wrap gap-2">
                  {quick.map((q) => (
                    <button key={q} onClick={() => ask(q)} className="text-xs rounded-full border rule px-3 py-1.5 hover:border-foreground/50">
                      {q}
                    </button>
                  ))}
                </div>
              )}
              {msgs.map((m, i) => (
                <div key={i} className={m.from === "user" ? "flex justify-end" : ""}>
                  <div className={`text-sm leading-relaxed rounded-xl px-3 py-2 max-w-[90%] ${m.from === "user" ? "bg-foreground text-background" : "bg-[color:var(--paper-2)]"}`}>
                    {m.text}
                    {m.a && m.a.actions.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{m.a.actions.map(renderAction)}</div>}
                    {m.a && i === msgs.length - 1 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.a.followUps.map((f) => (
                          <button key={f} onClick={() => ask(f)} className="text-[11px] text-muted-foreground underline underline-offset-2 hover:text-foreground">
                            {f}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex gap-2 border-t rule p-3"
            >
              <label htmlFor="mg-guide-input" className="sr-only">{ar ? "اكتب سؤالك" : "Ask a question"}</label>
              <input
                id="mg-guide-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={200}
                placeholder={ar ? "اسأل عن مشروع أو مهارة…" : "Ask about a project or skill…"}
                className="flex-1 min-w-0 rounded-full border rule bg-transparent px-4 py-2 text-sm outline-hidden focus:border-[color:var(--cobalt)]"
              />
              <button type="submit" className="rounded-full bg-foreground text-background px-4 text-sm">{ar ? "إرسال" : "Send"}</button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
