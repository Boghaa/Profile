import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Small animated robot mascot: bobs, blinks and follows the cursor with its eyes. */
export function MGBot({ size = 56, talking = false, full = false, wave = false }: { size?: number; talking?: boolean; full?: boolean; wave?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.max(1, Math.hypot(dx, dy));
      setEye({ x: (dx / d) * 2.6, y: (dy / d) * 2.2 });
    };
    window.addEventListener("pointermove", move);
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        loop();
      }, 2500 + Math.random() * 3000);
    };
    loop();
    return () => {
      window.removeEventListener("pointermove", move);
      clearTimeout(t);
    };
  }, [reduce]);

  return (
    <motion.svg
      ref={ref}
      width={size}
      height={full ? size * 1.5 : size}
      viewBox={full ? "0 0 64 96" : "0 0 64 64"}
      aria-hidden
      animate={reduce ? undefined : { y: [0, -3, 0], rotate: talking ? [0, -4, 4, 0] : 0 }}
      transition={{ duration: talking ? 0.9 : 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      {full && (
        <g>
          {/* neck + body */}
          <rect x="27" y="51" width="10" height="6" rx="2" fill="var(--cobalt)" />
          <rect x="14" y="56" width="36" height="28" rx="10" fill="var(--paper, #fff)" stroke="var(--cobalt)" strokeWidth="2.5" />
          <rect x="22" y="63" width="20" height="10" rx="4" fill="var(--stage-2, #1a1f2b)" />
          <motion.circle cx="27" cy="68" r="2" fill="var(--cyan)" animate={reduce ? undefined : { opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <rect x="31" y="66.5" width="8" height="3" rx="1.5" fill="var(--cobalt)" />
          {/* arms */}
          <rect x="5" y="60" width="8" height="18" rx="4" fill="var(--cobalt)" />
          <motion.g
            style={{ transformOrigin: "55px 61px" }}
            animate={reduce || !wave ? undefined : { rotate: [0, -150, -120, -150, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.6 }}
          >
            <rect x="51" y="60" width="8" height="18" rx="4" fill="var(--cobalt)" />
          </motion.g>
          {/* legs */}
          <rect x="20" y="84" width="8" height="9" rx="3" fill="var(--cobalt)" />
          <rect x="36" y="84" width="8" height="9" rx="3" fill="var(--cobalt)" />
        </g>
      )}
      {/* antenna */}
      <line x1="32" y1="6" x2="32" y2="14" stroke="var(--cobalt)" strokeWidth="2.5" strokeLinecap="round" />
      <motion.circle
        cx="32" cy="6" r="3.5" fill="var(--cyan)"
        animate={reduce ? undefined : { opacity: [1, 0.35, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
      {/* ears */}
      <rect x="5" y="28" width="6" height="12" rx="3" fill="var(--cobalt)" />
      <rect x="53" y="28" width="6" height="12" rx="3" fill="var(--cobalt)" />
      {/* head */}
      <rect x="9" y="14" width="46" height="38" rx="14" fill="var(--paper, #fff)" stroke="var(--cobalt)" strokeWidth="2.5" />
      {/* visor */}
      <rect x="15" y="21" width="34" height="20" rx="9" fill="var(--stage-2, #1a1f2b)" />
      {/* eyes */}
      <g transform={`translate(${eye.x} ${eye.y})`} style={{ transition: "transform 120ms ease-out" }}>
        <rect x="21" y={blink ? 30 : 26} width="7" height={blink ? 1.5 : 9} rx="3" fill="var(--cyan)" />
        <rect x="36" y={blink ? 30 : 26} width="7" height={blink ? 1.5 : 9} rx="3" fill="var(--cyan)" />
      </g>
      {/* mouth */}
      {talking ? (
        <motion.ellipse cx="32" cy="46.5" rx="4" initial={{ ry: 2 }} fill="var(--cyan)" animate={reduce ? { ry: 2 } : { ry: [1, 2.6, 1] }} transition={{ duration: 0.4, repeat: Infinity }} />
      ) : (
        <path d="M27 45.5 Q32 49 37 45.5" stroke="var(--cyan)" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
    </motion.svg>
  );
}
