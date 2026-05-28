"use client";

import { motion, useReducedMotion } from "framer-motion";

const agents = [
  {
    num: "01",
    badge: "Listing Agent",
    title: "Listing Optimization Agent",
    description:
      "Audits ASINs, rewrites titles, bullets and A+ copy, regenerates lifestyle imagery, and pushes everything back to Seller Central on a schedule you control.",
  },
  {
    num: "02",
    badge: "Ads Agent",
    title: "PPC Automation Agent",
    description:
      "Watches your campaigns 24/7, adjusts bids and budgets against a margin-aware ROAS target, kills wasted spend, and flags cannibalization before it hits your P&L.",
  },
  {
    num: "03",
    badge: "Reimbursement Agent",
    title: "FBA Reimbursement Agent",
    description:
      "Detects FBA losses, damaged and lost inventory, overcharged fees, and returns fraud files claims automatically and tracks every dollar of recovery.",
  },
  {
    num: "04",
    badge: "Catalog Agent",
    title: "Catalog & Pricing Agent",
    description:
      "Syncs stock, pricing, and content across Amazon, Walmart, Shopify, eBay, TikTok, and 15+ other marketplaces with per-channel rules, no manual effort.",
  },
  {
    num: "05",
    badge: "Review Agent",
    title: "Review & Support Agent",
    description:
      "Drafts and posts on-brand review replies, answers buyer messages, and routes the hard ones to a human trained on your tone and policies.",
  },
  {
    num: "06",
    badge: "Reporting Agent",
    title: "Reporting & Finance Agent",
    description:
      "Assembles weekly P&L, ad-spend deltas, and ops anomalies into a clean Slack or email briefing no analyst, no copy-paste, no manual dashboards.",
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;
const inView = { once: true, amount: 0.2 } as const;

const headerStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

const cardsStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const cardReveal = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: easeOut } },
};

const agentsBgStyles = `
  .agents-section-bg {
    background-color: #060918;
  }
  .agents-bg-radial {
    background:
      radial-gradient(ellipse 85% 65% at 50% 32%, rgba(55, 48, 120, 0.42) 0%, rgba(30, 35, 85, 0.18) 42%, transparent 72%),
      radial-gradient(ellipse 55% 45% at 78% 58%, rgba(120, 55, 150, 0.22) 0%, transparent 68%);
  }
  .agents-bg-blob {
    position: absolute;
    border-radius: 9999px;
    filter: blur(110px);
    pointer-events: none;
  }
  .agents-bg-blob-left {
    top: 18%;
    left: -8%;
    width: min(520px, 46vw);
    height: min(520px, 46vw);
    background: rgba(37, 99, 235, 0.22);
  }
  .agents-bg-blob-right {
    top: 28%;
    right: -6%;
    width: min(480px, 42vw);
    height: min(480px, 42vw);
    background: rgba(147, 51, 234, 0.24);
  }
  .agents-plus-grid {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='52' height='52' viewBox='0 0 52 52'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.09' stroke-width='1.2'%3E%3Cpath d='M26 21v10M21 26h10'/%3E%3C/g%3E%3C/svg%3E");
    background-size: 52px 52px;
    mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, #000 20%, transparent 78%);
  }
  .agent-card {
    background: linear-gradient(
      145deg,
      rgba(255, 255, 255, 0.07) 0%,
      rgba(255, 255, 255, 0.025) 42%,
      rgba(8, 12, 32, 0.35) 100%
    );
    backdrop-filter: blur(18px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    box-shadow:
      inset 1px 1px 0 rgba(255, 255, 255, 0.14),
      inset 0 -1px 0 rgba(0, 0, 0, 0.18),
      inset -1px 0 0 rgba(0, 0, 0, 0.12),
      0 10px 36px rgba(0, 0, 0, 0.24);
    transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  }
  .agent-card:hover {
    background: linear-gradient(
      145deg,
      rgba(255, 255, 255, 0.09) 0%,
      rgba(255, 255, 255, 0.035) 42%,
      rgba(10, 16, 40, 0.42) 100%
    );
    border-color: rgba(255, 255, 255, 0.12);
    box-shadow:
      inset 1px 1px 0 rgba(255, 255, 255, 0.18),
      inset 0 -1px 0 rgba(0, 0, 0, 0.2),
      inset -1px 0 0 rgba(0, 0, 0, 0.14),
      0 14px 40px rgba(0, 0, 0, 0.28);
  }
  .agent-index {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
    transition: background 0.3s ease, border-color 0.3s ease;
  }
  .agent-card:hover .agent-index {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.2);
  }
`;

function AgentCard({
  agent,
  reduceMotion,
}: {
  agent: (typeof agents)[0];
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      variants={cardReveal}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="agent-card group relative overflow-hidden p-7"
    >
      <motion.div
        className="agent-index mb-4 inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-[13px] font-bold text-white"
        whileHover={reduceMotion ? undefined : { scale: 1.06 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
      >
        {agent.num}
      </motion.div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 group-hover:text-white/55">
        {agent.badge}
      </p>
      <h3 className="mb-3 text-[17px] font-bold leading-snug text-white">{agent.title}</h3>
      <p className="text-[14px] leading-relaxed text-white transition-colors duration-300 group-hover:text-white/65">
        {agent.description}
      </p>
    </motion.div>
  );
}

export default function AIAgentsSection() {
  const reduceMotion = useReducedMotion();
  const motionState = reduceMotion ? "show" : "hidden";

  return (
    <>
      <style>{agentsBgStyles}</style>
      <section id="agents" className="agents-section-bg relative overflow-hidden py-24">
        <div className="agents-bg-radial pointer-events-none absolute inset-0" aria-hidden />
        <div className="agents-bg-blob agents-bg-blob-left" aria-hidden />
        <div className="agents-bg-blob agents-bg-blob-right" aria-hidden />
        <div className="agents-plus-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          className="max-w-[1000px] mb-12 lg:mb-14"
          variants={headerStagger}
          initial={motionState}
          whileInView="show"
          viewport={inView}
        >
          <motion.span
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/6 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm"
          >
            AI Agents
            <span className="text-[9px] leading-none opacity-90" aria-hidden="true">
              •
            </span>
            Automations
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-[58px] sm:text-[58px] font-extrabold text-white leading-tight mb-5"
          >
            Self-driving ecommerce AI agents
            <br className="hidden sm:block" />
            that run your ops while you sleep.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[16px] text-blue-200 leading-relaxed mb-8 max-w-[600px]"
          >
            Not just software you log into. AI automations that monitor, decide, and act
            across Amazon SP-API, Advertising API, Walmart, Shopify, and your back-office
            replacing &ldquo;someone has to check this daily&rdquo; seats on your org chart.
          </motion.p>
          <motion.a
            variants={fadeUp}
            href="#hero-form"
            whileHover={reduceMotion ? undefined : { scale: 1.03, x: 4 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-flex items-center gap-2 border border-white text-primary px-6 py-3 rounded-xl font-semibold text-[15px] bg-white hover:bg-white/80 transition-colors cursor-pointer"
          >
            See the Agents in Action
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={cardsStagger}
          initial={motionState}
          whileInView="show"
          viewport={inView}
        >
          {agents.map((agent) => (
            <AgentCard key={agent.num} agent={agent} reduceMotion={Boolean(reduceMotion)} />
          ))}
        </motion.div>
        </div>
      </section>
    </>
  );
}
