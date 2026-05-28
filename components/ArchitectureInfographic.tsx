"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import SectionBadge from "@/components/SectionBadge";

type NodeVariant = "input" | "input-accent" | "output" | "output-accent";

type FlowNode = {
  id: string;
  label: string;
  sub: string;
  icon: ReactNode;
  variant: NodeVariant;
};

type LinePath = {
  d: string;
  stroke: string;
  length: number;
};

const sectionContent = {
  badge: "Platform Architecture",
  title: "One platform. Every data source. Total control.",
  subtitle:
    "Your custom tool sits at the center — pulling from every channel, powering every output. No middleware, no lock-in.",
};

const variantStyles: Record<
  NodeVariant,
  { color: string; bg: string; border: string; shadow: string }
> = {
  input: {
    color: "text-primary",
    bg: "bg-[#F8F9FF]",
    border: "border-[#E4E9F7]",
    shadow: "shadow-[0_2px_14px_rgba(23,39,162,0.10)]",
  },
  "input-accent": {
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    shadow: "shadow-[0_2px_14px_rgba(16,185,129,0.14)]",
  },
  output: {
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    shadow: "shadow-[0_2px_14px_rgba(16,185,129,0.14)]",
  },
  "output-accent": {
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    shadow: "shadow-[0_2px_14px_rgba(245,158,11,0.14)]",
  },
};

const inputs: FlowNode[] = [
  {
    id: "sp-api",
    label: "Amazon SP-API",
    sub: "Orders · Listings · FBA",
    variant: "input",
    icon: <span className="text-[16px] leading-none">🛒</span>,
  },
  {
    id: "ads-api",
    label: "Advertising API",
    sub: "PPC · Campaigns · Bids",
    variant: "input",
    icon: <span className="text-[16px] leading-none">📊</span>,
  },
  {
    id: "walmart-shopify",
    label: "Walmart / Shopify",
    sub: "Multi-channel Inventory",
    variant: "input",
    icon: <span className="text-[16px] leading-none">🏪</span>,
  },
  {
    id: "fba-3pl",
    label: "FBA / 3PL Data",
    sub: "Shipments · Returns",
    variant: "input",
    icon: <span className="text-[16px] leading-none">📦</span>,
  },
  {
    id: "finance-erp",
    label: "Finance / ERP",
    sub: "P&L · COGS · Margins",
    variant: "input",
    icon: <span className="text-[16px] leading-none">💰</span>,
  },
  {
    id: "review-feedback",
    label: "Review & Feedback",
    sub: "",
    variant: "input-accent",
    icon: <span className="text-[16px] leading-none">⭐</span>,
  },
];

const outputs: FlowNode[] = [
  {
    id: "seller-dashboard",
    label: "Seller Dashboard",
    sub: "KPIs · Alerts · Health",
    variant: "output",
    icon: <span className="text-[16px] leading-none">🗂️</span>,
  },
  {
    id: "ppc-reports",
    label: "PPC Reports",
    sub: "ACOS · ROAS · Spend",
    variant: "output",
    icon: <span className="text-[16px] leading-none">📈</span>,
  },
  {
    id: "inventory-alerts",
    label: "Inventory Alerts",
    sub: "Reorder · Stockout Risk",
    variant: "output",
    icon: <span className="text-[16px] leading-none">🔔</span>,
  },
  {
    id: "finance-reports",
    label: "Finance Reports",
    sub: "Profit · COGS · ROI",
    variant: "output",
    icon: <span className="text-[16px] leading-none">📋</span>,
  },
  {
    id: "ai-automations",
    label: "AI Automations",
    sub: "Rules · Repricing · Alerts",
    variant: "output",
    icon: <span className="text-[16px] leading-none">⏱️</span>,
  },
  {
    id: "review-manager",
    label: "Review Manager",
    sub: "Responses · Alerts",
    variant: "output-accent",
    icon: <span className="text-[16px] leading-none">💬</span>,
  },
];

const inputLineColors = ["#A5B4FC", "#A5B4FC", "#A5B4FC", "#A5B4FC", "#A5B4FC", "#86EFAC"];
const outputLineColors = ["#86EFAC", "#86EFAC", "#86EFAC", "#86EFAC", "#86EFAC", "#FDBA74"];

// Total animation cycle: 0–50% = inputs flow in, 50–100% = outputs flow out
// Each line animates with a stagger so they don't all move at once.
const CYCLE_DURATION = 3200; // ms for full in→out loop

const DIAGRAM_DESIGN_WIDTH = 900;

const easeOut = [0.22, 1, 0.36, 1] as const;
const inView = { once: true, amount: 0.15 } as const;

const headerStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

const diagramBoxReveal = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: easeOut, delay: 0.08 },
  },
};

const diagramStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const columnReveal = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
};

const hubReveal = {
  hidden: { opacity: 0, scale: 0.72 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 200, damping: 22 },
  },
};

const inputNodesStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const outputNodesStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const nodeFromLeft = {
  hidden: { opacity: 0, x: -28 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

const nodeFromRight = {
  hidden: { opacity: 0, x: 28 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

const linesReveal = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease: easeOut, delay: 0.45 },
  },
};

function NodeItem({
  label,
  sub,
  icon,
  variant,
  reduceMotion,
}: FlowNode & { reduceMotion: boolean }) {
  const styles = variantStyles[variant];

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 ${styles.bg} ${styles.border} ${styles.shadow}`}
    >
      <div className="shrink-0">{icon}</div>
      <div className="min-w-0">
        <div className={`text-[13px] font-bold leading-snug ${styles.color}`}>{label}</div>
        {sub ? <div className="mt-0.5 text-[11px] leading-snug text-slate-500">{sub}</div> : null}
      </div>
    </motion.div>
  );
}

function bezierPath(x1: number, y1: number, x2: number, y2: number) {
  const midX = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
}

function AnimatedLine({
  d,
  stroke,
  length,
  isInput,
  index,
  total,
}: {
  d: string;
  stroke: string;
  length: number;
  isInput: boolean;
  index: number;
  total: number;
}) {
  if (!d || length === 0) return null;

  const phaseOffset = isInput ? 0 : CYCLE_DURATION / 2;
  const stagger = (index / total) * (CYCLE_DURATION / 2 - 400);
  const delayMs = -(phaseOffset + stagger);

  const dotDuration = CYCLE_DURATION / 2;

  return (
    <g>
      {/* Static dashed trail */}
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeDasharray="5 6"
        strokeLinecap="round"
        opacity={0.35}
      />

      {/* Animated glowing dot travelling along the path */}
      <circle r="4" fill={stroke} opacity="0.9" filter="url(#glow)">
        <animateMotion
          dur={`${dotDuration}ms`}
          repeatCount="indefinite"
          begin={`${delayMs}ms`}
          calcMode="spline"
          keyTimes="0;1"
          keySplines="0.4 0 0.6 1"
        >
          <mpath href={`#path-${isInput ? "in" : "out"}-${index}`} />
        </animateMotion>
      </circle>

      {/* Brighter core dot */}
      <circle r="2" fill="white" opacity="0.95">
        <animateMotion
          dur={`${dotDuration}ms`}
          repeatCount="indefinite"
          begin={`${delayMs}ms`}
          calcMode="spline"
          keyTimes="0;1"
          keySplines="0.4 0 0.6 1"
        >
          <mpath href={`#path-${isInput ? "in" : "out"}-${index}`} />
        </animateMotion>
      </circle>

      {/* Hidden path used by animateMotion */}
      <path
        id={`path-${isInput ? "in" : "out"}-${index}`}
        d={d}
        fill="none"
        stroke="none"
      />
    </g>
  );
}

function ArchitectureDiagram({ reduceMotion }: { reduceMotion: boolean }) {
  const motionState = reduceMotion ? "show" : "hidden";
  const shellRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const inputRefs = useRef<(HTMLDivElement | null)[]>([]);
  const outputRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scale, setScale] = useState(1);
  const [shellHeight, setShellHeight] = useState<number | undefined>(undefined);
  const [lines, setLines] = useState<{ inputs: LinePath[]; outputs: LinePath[] }>({
    inputs: [],
    outputs: [],
  });

  const measureLines = useCallback(() => {
    const container = containerRef.current;
    const hub = hubRef.current;
    if (!container || !hub) return;

    const cRect = container.getBoundingClientRect();
    const scaleX =
      container.offsetWidth > 0 ? cRect.width / container.offsetWidth : 1;
    const scaleY =
      container.offsetHeight > 0 ? cRect.height / container.offsetHeight : 1;

    const toLocalX = (clientX: number) => (clientX - cRect.left) / scaleX;
    const toLocalY = (clientY: number) => (clientY - cRect.top) / scaleY;

    const hRect = hub.getBoundingClientRect();
    const hubLeft = toLocalX(hRect.left);
    const hubRight = toLocalX(hRect.right);
    const hubCY = toLocalY(hRect.top + hRect.height / 2);

    const approxLength = (x1: number, y1: number, x2: number, y2: number) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      return Math.sqrt(dx * dx + dy * dy) * 1.2;
    };

    const inputsLines = inputRefs.current.map((el, i) => {
      if (!el) return { d: "", stroke: inputLineColors[i] ?? "#A5B4FC", length: 0 };
      const r = el.getBoundingClientRect();
      const x1 = toLocalX(r.right);
      const y1 = toLocalY(r.top + r.height / 2);
      return {
        d: bezierPath(x1, y1, hubLeft, hubCY),
        stroke: inputLineColors[i] ?? "#A5B4FC",
        length: approxLength(x1, y1, hubLeft, hubCY),
      };
    });

    const outputsLines = outputRefs.current.map((el, i) => {
      if (!el) return { d: "", stroke: outputLineColors[i] ?? "#86EFAC", length: 0 };
      const r = el.getBoundingClientRect();
      const x2 = toLocalX(r.left);
      const y2 = toLocalY(r.top + r.height / 2);
      return {
        d: bezierPath(hubRight, hubCY, x2, y2),
        stroke: outputLineColors[i] ?? "#86EFAC",
        length: approxLength(hubRight, hubCY, x2, y2),
      };
    });

    setLines({ inputs: inputsLines, outputs: outputsLines });
  }, []);

  const updateLayout = useCallback(() => {
    const shell = shellRef.current;
    const container = containerRef.current;
    if (!shell || !container) return;

    const available = shell.clientWidth;
    const nextScale = Math.min(1, available / DIAGRAM_DESIGN_WIDTH);
    setScale(nextScale);
    setShellHeight(container.offsetHeight * nextScale);
    measureLines();
  }, [measureLines]);

  useEffect(() => {
    let rafId: number;
    let attempts = 0;

    const tryMeasure = () => {
      const shell = shellRef.current;
      const hub = hubRef.current;
      const firstInput = inputRefs.current[0];
      const hRect = hub?.getBoundingClientRect();
      if (shell && hub && firstInput && hRect && hRect.width > 0) {
        updateLayout();
      } else if (attempts < 30) {
        attempts++;
        rafId = requestAnimationFrame(tryMeasure);
      }
    };

    rafId = requestAnimationFrame(tryMeasure);

    const shell = shellRef.current;
    if (!shell) return;

    const observer = new ResizeObserver(updateLayout);
    observer.observe(shell);

    window.addEventListener("resize", updateLayout);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", updateLayout);
    };
  }, [updateLayout]);

  return (
    <div
      ref={shellRef}
      className="relative w-full overflow-hidden"
      style={{ height: shellHeight }}
    >
      <motion.div
        ref={containerRef}
        className="absolute left-1/2 top-0 flex flex-row items-center gap-4"
        style={{
          width: DIAGRAM_DESIGN_WIDTH,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
        }}
        variants={diagramStagger}
        initial={motionState}
        whileInView="show"
        viewport={inView}
      >
      <motion.svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
        variants={linesReveal}
      >
        <defs>
          <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {lines.inputs.map((line, i) => (
          <AnimatedLine
            key={`in-${i}`}
            {...line}
            isInput={true}
            index={i}
            total={lines.inputs.length}
          />
        ))}

        {lines.outputs.map((line, i) => (
          <AnimatedLine
            key={`out-${i}`}
            {...line}
            isInput={false}
            index={i}
            total={lines.outputs.length}
          />
        ))}
      </motion.svg>

      <motion.div variants={columnReveal} className="relative z-10 w-[260px] shrink-0">
        <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Data Inputs
        </p>
        <motion.div className="flex flex-col gap-2.5" variants={inputNodesStagger}>
          {inputs.map((item, i) => (
            <motion.div
              key={item.id}
              variants={nodeFromLeft}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
            >
              <NodeItem {...item} reduceMotion={reduceMotion} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        variants={hubReveal}
        className="relative z-10 flex min-w-[132px] flex-1 shrink-0 items-center justify-center px-1"
      >
        <motion.div
          ref={hubRef}
          animate={
            reduceMotion
              ? undefined
              : {
                  boxShadow: [
                    "0 0 0 10px rgba(23,39,162,0.08), 0 16px 32px rgba(23,39,162,0.22)",
                    "0 0 0 14px rgba(23,39,162,0.12), 0 20px 40px rgba(23,39,162,0.28)",
                    "0 0 0 10px rgba(23,39,162,0.08), 0 16px 32px rgba(23,39,162,0.22)",
                  ],
                }
          }
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex h-[132px] w-[132px] flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_35%,#3B5BDB_0%,#1727A2_55%,#121F7A_100%)] text-center shadow-[0_0_0_10px_rgba(23,39,162,0.08),0_16px_32px_rgba(23,39,162,0.22)]"
        >
          <span className="pointer-events-none absolute inset-0 rounded-full opacity-20 bg-indigo-400" />
          <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-blue-200">
            Your Custom
          </div>
          <div className="text-[13px] font-bold uppercase leading-tight text-white">Platform</div>
          <div className="mt-1 text-[9px] font-medium text-blue-200">Owned · Built for You</div>
        </motion.div>
      </motion.div>

      <motion.div variants={columnReveal} className="relative z-10 w-[260px] shrink-0">
        <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Your Outputs
        </p>
        <motion.div className="flex flex-col gap-2.5" variants={outputNodesStagger}>
          {outputs.map((item, i) => (
            <motion.div
              key={item.id}
              variants={nodeFromRight}
              ref={(el) => {
                outputRefs.current[i] = el;
              }}
            >
              <NodeItem {...item} reduceMotion={reduceMotion} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      </motion.div>
    </div>
  );
}

export default function ArchitectureInfographic() {
  const reduceMotion = useReducedMotion();
  const motionState = reduceMotion ? "show" : "hidden";

  return (
    <section id="platform" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          className="mb-12 lg:mb-14 text-center"
          variants={headerStagger}
          initial={motionState}
          whileInView="show"
          viewport={inView}
        >
          <SectionBadge variants={fadeUp} className="mb-5">
            {sectionContent.badge}
          </SectionBadge>
          <motion.h2
            variants={fadeUp}
            className="font-serif text-[36px] sm:text-[44px] lg:text-[48px] max-w-[800px] mx-auto font-extrabold text-slate-900 mb-3 leading-[1.15]"
          >
            {sectionContent.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[16px] text-slate-500 max-w-[600px] mx-auto"
          >
            {sectionContent.subtitle}
          </motion.p>
        </motion.div>

        <motion.div
          variants={diagramBoxReveal}
          initial={motionState}
          whileInView="show"
          viewport={inView}
          className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-3 sm:p-6 lg:p-8 shadow-[0_4px_16px_rgba(23,39,162,0.06),0_20px_50px_rgba(23,39,162,0.12)]"
        >
          <ArchitectureDiagram reduceMotion={Boolean(reduceMotion)} />
        </motion.div>
      </div>
    </section>
  );
}
