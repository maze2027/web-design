"use client";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Speedometer from the logo: arc segments light up, needle sweeps, then the neon check draws.
 * Purely decorative; the label is announced as plain text.
 */
const CX = 200, CY = 200, R = 150;
const START = -210, END = 30; // degrees (0 = right)
const polar = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
};
const arc = (a0: number, a1: number, r = R) => {
  const [x0, y0] = polar(a0, r);
  const [x1, y1] = polar(a1, r);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
const SEGMENTS = 6;
const segColors = ["#ffffff", "#ffffff", "#e6e7e8", "#e6e7e8", "#9a9c9f", "#808285"];

export function Gauge({ label, done }: { label: string; done: string }) {
  const reduce = useReducedMotion();
  const v = useMotionValue(reduce ? 100 : 0);
  const [pct, setPct] = useState(reduce ? 100 : 0);
  const [complete, setComplete] = useState(!!reduce);
  const angle = useTransform(v, [0, 100], [START, END]);
  const rotate = useTransform(angle, (a) => a + 90);

  const run = () => {
    if (reduce) return;
    setComplete(false);
    v.set(0);
    const c = animate(v, 100, {
      duration: 2.6,
      delay: 0.9,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (x) => setPct(Math.round(x)),
      onComplete: () => setComplete(true),
    });
    return () => c.stop();
  };
  useEffect(run, []); // eslint-disable-line react-hooks/exhaustive-deps

  const gap = 4;
  const span = (END - START) / SEGMENTS;
  return (
    <button type="button" onClick={run} className="group relative block w-full cursor-pointer select-none outline-none" aria-label={`${label}: ${done}`}>
      <svg viewBox="0 0 400 300" className="w-full overflow-visible" aria-hidden>
        <defs>
          <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="trail" x1="0" x2="1">
            <stop offset="0" stopColor="#01ff15" stopOpacity="0" />
            <stop offset="1" stopColor="#01ff15" stopOpacity=".9" />
          </linearGradient>
        </defs>
        {/* ticks */}
        {Array.from({ length: 41 }, (_, i) => {
          const a = START + ((END - START) * i) / 40;
          const [x0, y0] = polar(a, R - 34);
          const [x1, y1] = polar(a, R - (i % 5 === 0 ? 48 : 40));
          return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="white" strokeOpacity={i % 5 === 0 ? 0.45 : 0.18} strokeWidth={i % 5 === 0 ? 2 : 1} />;
        })}
        {/* segments */}
        {Array.from({ length: SEGMENTS }, (_, i) => {
          const a0 = START + i * span + gap / 2;
          const a1 = START + (i + 1) * span - gap / 2;
          const lit = pct >= ((i + 1) / SEGMENTS) * 100 - 8;
          return (
            <path
              key={i}
              d={arc(a0, a1)}
              fill="none"
              strokeWidth={22}
              stroke={segColors[i]}
              style={{ opacity: lit ? 1 : 0.12, transition: "opacity .35s" }}
            />
          );
        })}
        {/* neon progress trail */}
        <motion.path d={arc(START, END, R + 22)} fill="none" stroke="#01ff15" strokeWidth={3} strokeLinecap="round" filter="url(#neon-glow)" style={{ pathLength: useTransform(v, [0, 100], [0, 1]) }} />
        {/* needle */}
        <motion.g style={{ rotate, originX: `${CX}px`, originY: `${CY}px` }}>
          <path d={`M ${CX - 5} ${CY} L ${CX} ${CY - R + 40} L ${CX + 5} ${CY} Z`} fill="#01ff15" filter="url(#neon-glow)" />
        </motion.g>
        <circle cx={CX} cy={CY} r={14} fill="#050607" stroke="#01ff15" strokeWidth={3} />
        {/* check */}
        <motion.path
          d="M 150 238 L 188 272 L 268 186"
          fill="none"
          stroke="#01ff15"
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#neon-glow)"
          initial={false}
          animate={{ pathLength: complete ? 1 : 0, opacity: complete ? 1 : 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute inset-x-0 top-[36%] text-center">
        <motion.p animate={{ opacity: complete ? 0 : 1, y: complete ? -8 : 0 }} className="font-display text-5xl font-black tabular-nums text-white [font-stretch:120%]">
          {pct}
          <span className="text-2xl text-neon">%</span>
        </motion.p>
      </div>
      <div className="mt-1 flex items-center justify-center gap-2 text-center">
        <span className={`size-2 rounded-full ${complete ? "bg-neon animate-pulse-ring" : "bg-white/40"}`} />
        <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/80 [font-stretch:125%]" aria-live="polite">
          {complete ? done : label}
        </span>
      </div>
    </button>
  );
}
