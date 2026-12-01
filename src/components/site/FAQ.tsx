import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { faq } from "@/data/faq";
import { openGuide } from "./MGGuide";

export function FAQ() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const [open, setOpen] = useState<string | null>(faq[0]?.id ?? null);
  return (
    <section id="faq" className="container-x py-24 md:py-32 grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="label-mono">{ar ? "أسئلة شائعة" : "FAQ"}</div>
        <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">{ar ? "أسئلة العملاء قبل ما نبدأ." : "What clients ask before we start."}</h2>
        <p className="mt-4 text-muted-foreground">{ar ? "مش لاقي سؤالك؟ اسأل MG أو ابعتلي مباشرة." : "Don't see your question? Ask MG or message me directly."}</p>
        <button type="button" onClick={openGuide} className="mt-6 rounded-full border rule px-5 py-2.5 text-sm font-medium hover:border-foreground">
          {ar ? "اسأل MG" : "Ask MG"}
        </button>
      </div>
      <ul className="lg:col-span-8 divide-y rule border-y rule">
        {faq.map((f) => {
          const isOpen = open === f.id;
          return (
            <li key={f.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${f.id}`}
                  onClick={() => setOpen(isOpen ? null : f.id)}
                  className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 text-start text-base md:text-lg font-medium"
                >
                  <span className="min-w-0">{f.q[lang]}</span>
                  <span aria-hidden className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border rule transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
              </h3>
              <div id={`faq-${f.id}`} hidden={!isOpen} className="pb-6 pe-12 text-muted-foreground leading-relaxed">
                {f.a[lang]}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
