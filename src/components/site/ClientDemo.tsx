import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";

type L = { en: string; ar: string };
const steps: { key: string; t: L; d: L }[] = [
  { key: "brief", t: { en: "Client brief", ar: "طلب العميل" }, d: { en: "We start with the real problem, in the client's words.", ar: "بنبدأ بالمشكلة الحقيقية بكلام العميل نفسه." } },
  { key: "discover", t: { en: "Discovery", ar: "الفهم والتحليل" }, d: { en: "Users, workflows and rules turn into clear requirements.", ar: "المستخدمين وسير العمل والقواعد بيتحولوا لمتطلبات واضحة." } },
  { key: "arch", t: { en: "Architecture", ar: "المعمارية" }, d: { en: "I design the pieces and how they talk before writing code.", ar: "بصمم الأجزاء وإزاي بتتكلم مع بعض قبل ما أكتب كود." } },
  { key: "build", t: { en: "Build", ar: "التنفيذ" }, d: { en: "Interface, API and data built together, shown to the client weekly.", ar: "الواجهة والـ API والبيانات بيتبنوا مع بعض، والعميل بيشوف كل أسبوع." } },
  { key: "test", t: { en: "Validate", ar: "الاختبار" }, d: { en: "Automated tests plus a walkthrough with real users.", ar: "اختبارات تلقائية وتجربة مع مستخدمين حقيقيين." } },
  { key: "launch", t: { en: "Launch & improve", ar: "الإطلاق والتحسين" }, d: { en: "Deploy, monitor, and keep improving from real usage.", ar: "نشر ومتابعة وتحسين مستمر من الاستخدام الفعلي." } },
];

const Win = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="h-full rounded-xl border rule bg-[color:var(--paper)] overflow-hidden flex flex-col">
    <div className="flex items-center gap-1.5 px-3 py-2 border-b rule">
      <span className="h-2 w-2 rounded-full bg-foreground/20" />
      <span className="h-2 w-2 rounded-full bg-foreground/20" />
      <span className="h-2 w-2 rounded-full bg-foreground/20" />
      <span className="ms-2 font-mono text-[10px] text-muted-foreground">{title}</span>
    </div>
    <div className="flex-1 p-4 md:p-5 overflow-hidden">{children}</div>
  </div>
);

const appear = (n: number) => ({ initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.15 + n * 0.25 } });

function Screen({ k, ar }: { k: string; ar: boolean }) {
  if (k === "brief")
    return (
      <Win title="chat · client">
        <div className="space-y-3 text-sm">
          <motion.div {...appear(0)} className="max-w-[85%] rounded-2xl rounded-ss-sm bg-[color:var(--paper-2)] px-3 py-2">
            {ar ? "عندنا 3 فروع عيادات والحجوزات كلها على واتساب وورق. المرضى بيستنوا كتير وبنضيّع مواعيد." : "We run 3 clinic branches. Bookings live in WhatsApp and paper. Patients wait, and we lose appointments."}
          </motion.div>
          <motion.div {...appear(2)} className="ms-auto max-w-[85%] rounded-2xl rounded-se-sm bg-foreground text-background px-3 py-2">
            {ar ? "تمام. مين بيحجز؟ ومين بيأكد؟ وإيه اللي بيحصل لو الدكتور اعتذر؟" : "Got it. Who books, who confirms, and what happens when a doctor cancels?"}
          </motion.div>
          <motion.div {...appear(4)} className="max-w-[85%] rounded-2xl rounded-ss-sm bg-[color:var(--paper-2)] px-3 py-2">
            {ar ? "الاستقبال… ولما الدكتور يعتذر بنتصل بكل واحد بإيدنا 😅" : "Reception… and when a doctor cancels we call everyone by hand 😅"}
          </motion.div>
        </div>
      </Win>
    );
  if (k === "discover") {
    const items = ar
      ? ["3 أدوار: مريض، استقبال، دكتور", "حجز أونلاين بمواعيد حقيقية", "تنبيه تلقائي لو الموعد اتلغى", "لوحة لكل فرع", "واجهة عربي وإنجليزي"]
      : ["3 roles: patient, reception, doctor", "Online booking against real slots", "Auto-notify on cancellation", "Dashboard per branch", "Arabic + English interface"];
    return (
      <Win title="requirements.md">
        <ul className="space-y-2.5 text-sm">
          {items.map((it, n) => (
            <motion.li key={it} {...appear(n)} className="flex items-center gap-2">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 + n * 0.25 }} className="grid h-5 w-5 place-items-center rounded-full bg-[color:var(--cobalt)] text-[10px] text-[color:var(--paper)]">✓</motion.span>
              {it}
            </motion.li>
          ))}
        </ul>
      </Win>
    );
  }
  if (k === "arch") {
    const nodes = [
      { l: ar ? "تطبيق الويب" : "Web app", x: 15, y: 25 },
      { l: ar ? "الموبايل" : "Mobile", x: 15, y: 75 },
      { l: "API", x: 50, y: 50 },
      { l: "PostgreSQL", x: 85, y: 25 },
      { l: ar ? "التنبيهات" : "Notifications", x: 85, y: 75 },
    ];
    const links = [[0, 2], [1, 2], [2, 3], [2, 4]];
    // Lines run centre-to-centre in the same % space as the nodes, so they always meet.
    return (
      <Win title="architecture">
        <div className="relative h-full min-h-[240px]" dir="ltr">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {links.map(([f, t], n) => (
              <motion.line
                key={n}
                x1={nodes[f].x} y1={nodes[f].y} x2={nodes[t].x} y2={nodes[t].y}
                stroke="var(--cobalt)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeDasharray="5 4"
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.5 + n * 0.2, duration: 0.6 }}
              />
            ))}
          </svg>
          {nodes.map((n, j) => (
            <motion.div
              key={n.l}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: j * 0.12 }}
              style={{ left: `${n.x}%`, top: `${n.y}%`, translate: "-50% -50%" }}
              className={`absolute whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-medium shadow-sm ${j === 2 ? "border-[color:var(--cobalt)] bg-[color:var(--cobalt)] text-[color:var(--paper)]" : "rule bg-[color:var(--paper-2)]"}`}
            >
              {n.l}
            </motion.div>
          ))}
        </div>
      </Win>
    );
  }
  if (k === "build") {
    const code = ["POST /bookings", "  check slot free", "  save booking", "  notify patient ✓"];
    return (
      <div className="grid h-full gap-3 sm:grid-cols-2">
        <Win title="api/bookings.ts">
          <pre dir="ltr" className="font-mono text-xs leading-6 text-start">
            {code.map((c, n) => (
              <motion.div key={c} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + n * 0.35 }}>{c}</motion.div>
            ))}
          </pre>
        </Win>
        <Win title={ar ? "معاينة الواجهة" : "UI preview"}>
          <div className="space-y-2">
            <motion.div {...appear(0)} className="text-sm font-semibold">{ar ? "احجز موعدك" : "Book a visit"}</motion.div>
            <div className="grid grid-cols-3 gap-1.5">
              {["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"].map((s, n) => (
                <motion.div key={s} {...appear(n * 0.5)} className={`rounded-md border rule py-1.5 text-center text-xs font-mono ${n === 2 ? "bg-[color:var(--cobalt)] text-[color:var(--paper)]" : ""}`}>{s}</motion.div>
              ))}
            </div>
            <motion.div {...appear(4)} className="rounded-md bg-foreground py-2 text-center text-xs text-background">{ar ? "تأكيد الحجز" : "Confirm booking"}</motion.div>
          </div>
        </Win>
      </div>
    );
  }
  if (k === "test") {
    const tests = ar ? ["حجز موعد متاح", "رفض موعد محجوز", "تنبيه عند الإلغاء", "صلاحيات الاستقبال", "عرض عربي RTL"] : ["books a free slot", "rejects a taken slot", "notifies on cancel", "reception permissions", "Arabic RTL layout"];
    return (
      <Win title="tests">
        <ul className="space-y-2 font-mono text-xs">
          {tests.map((t, n) => (
            <motion.li key={t} {...appear(n)} className="flex items-center gap-2">
              <span className="text-[color:var(--cyan)]">PASS</span> {t}
            </motion.li>
          ))}
        </ul>
      </Win>
    );
  }
  return (
    <Win title="deploy">
      <div className="space-y-2 font-mono text-xs">
        {["build ✓", "migrate database ✓", "deploy ✓", ar ? "المتابعة شغالة ✓" : "monitoring on ✓"].map((l, n) => (
          <motion.div key={l} {...appear(n)}>$ {l}</motion.div>
        ))}
        <motion.div {...appear(4)} className="mt-4 inline-flex items-center gap-2 rounded-full border rule px-3 py-1.5 font-sans text-sm">
          <span className="h-2 w-2 rounded-full bg-[color:var(--cyan)]" /> {ar ? "النظام شغال للفروع الثلاثة" : "Live for all three branches"}
        </motion.div>
      </div>
    </Win>
  );
}

/** Illustrative, auto-playing walkthrough of how Mostafa runs a client project. */
export function ClientDemo() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((n) => (n + 1) % steps.length), 5500);
    return () => clearInterval(id);
  }, [playing]);
  const s = steps[i];

  return (
    <section className="bg-[color:var(--paper-2)] border-y rule">
      <div className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="label-mono">{ar ? "إزاي بشتغل" : "How I work"}</div>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">{ar ? "تعالى نبني مشروع لعميل… مع بعض." : "Let's build a client project — together."}</h2>
            <p className="mt-4 text-muted-foreground">{ar ? "مثال توضيحي لعيادة بثلاث فروع يوريك الرحلة من أول رسالة لحد الإطلاق." : "An illustrative example — a three-branch clinic — from the first message to launch."}</p>
          </div>
          <button type="button" onClick={() => setPlaying((v) => !v)} className="h-10 rounded-full border rule px-4 text-sm hover:border-foreground">
            {playing ? (ar ? "إيقاف العرض" : "Pause demo") : (ar ? "تشغيل العرض" : "Play demo")}
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <ol className="lg:col-span-4 space-y-2">
            {steps.map((st, n) => (
              <li key={st.key}>
                <button
                  type="button"
                  onClick={() => { setPlaying(false); setI(n); }}
                  aria-current={n === i ? "step" : undefined}
                  className={`w-full text-start rounded-xl border px-4 py-3 transition ${n === i ? "border-[color:var(--cobalt)] bg-[color:var(--paper)] shadow-sm" : "rule hover:bg-[color:var(--paper)]/60"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs ${n <= i ? "bg-[color:var(--cobalt)] text-[color:var(--paper)]" : "border rule"}`}>{n + 1}</span>
                    <span className="font-medium">{st.t[lang]}</span>
                  </div>
                  {n === i && <p className="mt-2 ps-10 text-sm text-muted-foreground">{st.d[lang]}</p>}
                </button>
              </li>
            ))}
          </ol>
          <div className="lg:col-span-8 min-h-[320px] md:min-h-[360px]">
            <AnimatePresence mode="wait">
              <motion.div key={s.key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="h-full min-h-[320px] md:min-h-[360px]">
                <Screen k={s.key} ar={ar} />
              </motion.div>
            </AnimatePresence>
            <p className="mt-3 label-mono">{ar ? "* مثال توضيحي وليس عميلًا حقيقيًا" : "* Illustrative example, not a real client"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
