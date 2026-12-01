import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { ArchitectureDiagram as Diagram } from "@/data/projects";
import { useI18n } from "@/i18n/I18nProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Columns helper so stubs line up with node centres. */
const cols = (n: number) => ({ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` });

function Connector({ from, to, reduce, delay }: { from: number; to: number; reduce: boolean | null; delay: number }) {
  const max = Math.max(from, to);
  const inset = `${100 / (2 * max)}%`;
  const draw = (axis: "x" | "y", d: number): Variants | undefined => {
    if (reduce) return undefined;
    const transition = { duration: 0.4, delay: delay + d, ease: EASE };
    return axis === "x"
      ? { hidden: { scaleX: 0 }, show: { scaleX: 1, transition } }
      : { hidden: { scaleY: 0 }, show: { scaleY: 1, transition } };
  };
  return (
    <div aria-hidden className="relative h-10">
      {/* stubs down from the upper row */}
      <div className="absolute inset-x-0 top-0 grid h-1/2" style={cols(from)}>
        {Array.from({ length: from }, (_, k) => (
          <div key={k} className="flex justify-center">
            <motion.span variants={draw("y", 0)} className="block h-full w-px origin-top bg-[color:var(--cobalt)]/50" />
          </div>
        ))}
      </div>
      {/* horizontal bus (only when the flow branches) */}
      {max > 1 && (
        <motion.span
          variants={draw("x", 0.15)}
          className="absolute top-1/2 h-px bg-[color:var(--cobalt)]/50"
          style={{ insetInlineStart: inset, insetInlineEnd: inset }}
        />
      )}
      {/* stubs into the lower row, with an arrow head and a travelling pulse */}
      <div className="absolute inset-x-0 bottom-0 grid h-1/2" style={cols(to)}>
        {Array.from({ length: to }, (_, k) => (
          <div key={k} className="relative flex justify-center">
            <motion.span variants={draw("y", 0.3)} className="block h-full w-px origin-top bg-[color:var(--cobalt)]/50" />
            <span className="absolute -bottom-0.5 h-0 w-0 border-x-[4px] border-t-[5px] border-x-transparent border-t-[color:var(--cobalt)]" />
            {!reduce && (
              <span
                className="arch-pulse absolute start-1/2 top-0 h-1.5 w-1.5 -ms-[3px] rounded-full bg-[color:var(--cyan)]"
                style={{ animationDelay: `${delay + k * 0.25}s` }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const { t, lang } = useI18n();
  const reduce = useReducedMotion();
  const tr = (label: string) => t.diagram.layers[label] ?? label;
  const rows = diagram.layers;

  return (
    <motion.figure
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="relative overflow-hidden rounded-2xl border rule bg-[color:var(--paper-2)] p-5 md:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{ backgroundImage: "radial-gradient(color-mix(in oklab, var(--foreground) 18%, transparent) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
      />
      <div className="relative">
        {diagram.title && (
          <div className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[color:var(--cobalt)]" />
            <div className="label-mono">{diagram.title}</div>
          </div>
        )}
        {rows.map((row, i) => (
          <div key={i}>
            <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 items-center">
              <span className="font-mono text-[10px] text-muted-foreground">{lang === "ar" ? `ط${i + 1}` : `L${i + 1}`}</span>
              <div className="grid gap-2 md:gap-3" style={cols(row.length)}>
                {row.map((node, k) => (
                  <motion.div
                    key={node}
                    variants={{
                      hidden: { opacity: 0, y: 10, scale: 0.96 },
                      show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, delay: i * 0.3 + k * 0.06, ease: EASE } },
                    }}
                    className={`group relative min-w-0 rounded-lg border bg-[color:var(--paper)] px-2 py-3 md:px-4 text-center text-xs md:text-sm font-medium shadow-sm transition-[border-color,box-shadow] hover:border-[color:var(--cobalt)] hover:shadow-md ${i === 0 ? "border-[color:var(--cobalt)]/50" : "rule"}`}
                  >
                    <span className="block break-words">{tr(node)}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            {i < rows.length - 1 && (
              <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3">
                <span />
                <Connector from={row.length} to={rows[i + 1].length} reduce={reduce} delay={i * 0.3 + 0.2} />
              </div>
            )}
          </div>
        ))}
        {diagram.caption && <figcaption className="label-mono mt-6">{diagram.caption}</figcaption>}
      </div>
    </motion.figure>
  );
}
