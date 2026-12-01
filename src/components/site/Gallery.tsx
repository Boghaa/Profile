import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { GalleryGroup, GalleryItem } from "@/data/galleries";
import { useI18n } from "@/i18n/I18nProvider";

const INITIAL = 8;

export function Gallery({ groups, title }: { groups: GalleryGroup[]; title: string }) {
  const { lang } = useI18n();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const group = groups[active] ?? groups[0];
  if (!group) return null;
  const items = group.items;
  const shown = expanded ? items : items.slice(0, INITIAL);
  const ar = lang === "ar";

  return (
    <div>
      {groups.length > 1 && (
        <div role="tablist" aria-label={ar ? "مسارات المعرض" : "Gallery tracks"} className="flex flex-wrap gap-2">
          {groups.map((g, i) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => {
                setActive(i);
                setExpanded(false);
              }}
              className={`text-xs rounded-full border px-3 py-1.5 transition ${
                i === active ? "bg-foreground text-background border-foreground" : "rule text-muted-foreground hover:text-foreground"
              }`}
            >
              {ar ? g.labelAr : g.label} · {g.items.length}
            </button>
          ))}
        </div>
      )}
      <div
        className={`mt-6 grid gap-4 ${
          group.frame === "mobile" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {shown.map((it, i) => (
          <button
            key={it.src}
            onClick={() => setOpen(i)}
            className="group text-start rounded-xl border rule bg-[color:var(--paper-2)] overflow-hidden hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-[color:var(--cobalt)] transition"
            aria-label={`${ar ? "فتح" : "Open"}: ${ar ? it.captionAr : it.caption}`}
          >
            <div className={`overflow-hidden bg-[color:var(--paper)] ${group.frame === "mobile" ? "aspect-[860/1400]" : "aspect-[16/10]"}`}>
              <img
                src={it.src}
                alt={`${title} — ${ar ? it.captionAr : it.caption}`}
                loading="lazy"
                decoding="async"
                width={it.w}
                height={it.h}
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="px-3 py-2 label-mono !text-foreground/75 truncate">{ar ? it.captionAr : it.caption}</div>
          </button>
        ))}
      </div>
      {items.length > INITIAL && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-6 rounded-full border border-foreground/25 px-4 py-2 text-sm hover:border-foreground transition"
        >
          {expanded
            ? ar ? "عرض أقل" : "Show fewer"
            : ar ? `عرض كل الشاشات (${items.length})` : `View all screens (${items.length})`}
        </button>
      )}
      <AnimatePresence>
        {open !== null && (
          <Lightbox items={items} index={open} setIndex={setOpen} title={title} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Lightbox({
  items,
  index,
  setIndex,
  title,
}: {
  items: GalleryItem[];
  index: number;
  setIndex: (i: number | null) => void;
  title: string;
}) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const item = items[index];
  const go = useCallback(
    (d: number) => setIndex((index + d + items.length) % items.length),
    [index, items.length, setIndex],
  );

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      // Visual direction: in RTL the "next" arrow points left.
      if (e.key === "ArrowRight") go(ar ? -1 : 1);
      if (e.key === "ArrowLeft") go(ar ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, ar, setIndex]);

  if (!item) return null;
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — ${ar ? "معرض الشاشات" : "screen gallery"}`}
      className="fixed inset-0 z-[80] bg-[color:var(--overlay)] backdrop-blur-sm flex flex-col"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? { opacity: 1 } : { opacity: 0 }}
      onClick={() => setIndex(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const start = touchX.current;
        const end = e.changedTouches[0]?.clientX;
        if (start == null || end == null) return;
        const dx = end - start;
        if (Math.abs(dx) > 50) go(dx < 0 ? (ar ? -1 : 1) : ar ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between px-4 md:px-8 py-4 text-[color:var(--overlay-fg)]" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <div className="font-mono text-[11px] tracking-widest uppercase opacity-70">
            {index + 1} / {items.length}
          </div>
          <div className="text-sm md:text-base font-medium truncate">{ar ? item.captionAr : item.caption}</div>
        </div>
        <button
          ref={closeRef}
          onClick={() => setIndex(null)}
          className="shrink-0 rounded-full border border-current/30 px-3 py-1.5 text-sm"
          aria-label={ar ? "إغلاق" : "Close"}
        >
          ✕
        </button>
      </div>
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 md:px-20 pb-6">
        <motion.img
          key={item.src}
          src={item.src}
          alt={`${title} — ${ar ? item.captionAr : item.caption}`}
          className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        />
        {items.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute start-2 md:start-6 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[color:var(--overlay-fg)]/10 text-[color:var(--overlay-fg)] hover:bg-[color:var(--overlay-fg)]/20"
              aria-label={ar ? "السابق" : "Previous"}
            >
              {ar ? "→" : "←"}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute end-2 md:end-6 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[color:var(--overlay-fg)]/10 text-[color:var(--overlay-fg)] hover:bg-[color:var(--overlay-fg)]/20"
              aria-label={ar ? "التالي" : "Next"}
            >
              {ar ? "←" : "→"}
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}
