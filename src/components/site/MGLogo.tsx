import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** MG logo: a solid geometric M interlocked with an open G ring and a signal node. */
export function MGMark({ size = 28, animated = false, className }: { size?: number; animated?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const draw = animated && !reduce;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" className="fill-[color:var(--ink)]" />
      <motion.path
        d="M4 22V10h2.9l3.35 6 3.35-6h2.9v12h-2.7v-7.3l-3.55 6.1-3.55-6.1V22z"
        fill="var(--paper)"
        initial={draw ? { opacity: 0, y: 3 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M26.8 12.6A5.2 5.2 0 1 0 28.2 16h-4"
        stroke="var(--cobalt)"
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={draw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
