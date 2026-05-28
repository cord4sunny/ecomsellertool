"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollToHeroForm } from "@/lib/scroll-to-hero-form";

const perksRow1 = [
  "No NDA required to start",
  "Scope + fixed quote in 1 week",
  "You own the repo forever",
];

const perksRow2 = ["No monthly fees, ever", "Response within 24 hrs"];

const easeOut = [0.22, 1, 0.36, 1] as const;
const inView = { once: true, amount: 0.2 } as const;

const contentStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut } },
};

const perksStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
};

const perkReveal = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: easeOut } },
};

function PerkItem({ label }: { label: string }) {
  return (
    <motion.div variants={perkReveal} className="flex items-center gap-2">
      <svg width="9" height="10" viewBox="0 0 9 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0.337891 6.51709C0.24056 6.41976 0.160156 6.33301 0.0966797 6.25684C0.0332031 6.17643 0.00146484 6.10661 0.00146484 6.04736C0.00146484 5.98389 0.0289714 5.92887 0.0839844 5.88232C0.143229 5.83154 0.213053 5.79134 0.293457 5.76172C0.373861 5.72786 0.458496 5.70459 0.547363 5.69189C0.640462 5.67497 0.71875 5.6665 0.782227 5.6665C0.849935 5.6665 0.904948 5.68343 0.947266 5.71729C0.993815 5.74691 1.04671 5.79134 1.10596 5.85059C1.50374 6.24837 1.86344 6.67578 2.18506 7.13281C2.5109 7.58984 2.81136 8.04264 3.08643 8.49121C3.6154 7.02702 4.23112 5.60726 4.93359 4.23193C5.63607 2.85661 6.42741 1.56803 7.30762 0.366211C7.39225 0.247721 7.52344 0.156738 7.70117 0.0932617C7.88314 0.0297852 8.08626 -0.00195312 8.31055 -0.00195312C8.38249 -0.00195312 8.43962 0.0128581 8.48193 0.0424805C8.52425 0.0678711 8.54541 0.105957 8.54541 0.156738C8.54541 0.20752 8.53906 0.251953 8.52637 0.290039C8.51367 0.323893 8.48405 0.370443 8.4375 0.429688C7.96777 1.05176 7.51074 1.70345 7.06641 2.38477C6.6263 3.06608 6.20524 3.78548 5.80322 4.54297C5.4012 5.29622 5.02035 6.08757 4.66064 6.91699C4.30094 7.74642 3.97087 8.61816 3.67041 9.53223C3.66195 9.55762 3.63867 9.58089 3.60059 9.60205C3.5625 9.61898 3.51595 9.63379 3.46094 9.64648C3.40592 9.65918 3.34456 9.66764 3.27686 9.67188C3.20915 9.68034 3.14144 9.68457 3.07373 9.68457C2.9764 9.68457 2.88753 9.67399 2.80713 9.65283C2.72673 9.6359 2.66748 9.5957 2.62939 9.53223C2.42627 9.18522 2.23796 8.88053 2.06445 8.61816C1.89095 8.35156 1.71533 8.104 1.5376 7.87549C1.35986 7.64697 1.17367 7.4248 0.979004 7.20898C0.788574 6.99316 0.57487 6.76253 0.337891 6.51709Z"
          fill="#86EFAC"
        />
      </svg>
      <span className="text-[14px] text-white/90 whitespace-nowrap">{label}</span>
    </motion.div>
  );
}

export default function FinalCTA() {
  const reduceMotion = useReducedMotion();
  const motionState = reduceMotion ? "show" : "hidden";

  return (
    <section id="pricing" className="relative overflow-hidden bg-[#020617] py-24">
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: reduceMotion ? 1 : 0 }}
        whileInView={{ opacity: 1 }}
        viewport={inView}
        transition={{ duration: 1, ease: easeOut }}
        style={{
          background: `
            radial-gradient(ellipse 120% 90% at 50% 110%, rgba(37, 99, 235, 0.22) 0%, transparent 52%),
            radial-gradient(ellipse 75% 55% at 50% 42%, rgba(30, 58, 138, 0.34) 0%, transparent 68%),
            radial-gradient(ellipse 100% 100% at 50% 50%, transparent 35%, rgba(2, 6, 23, 0.55) 100%)
          `,
        }}
      />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 text-center">
        <motion.div
          variants={contentStagger}
          initial={motionState}
          whileInView="show"
          viewport={inView}
        >
          <motion.span
            variants={fadeUp}
            className="mb-8 inline-flex items-center rounded-full border border-white/25 bg-white/6 px-6 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm"
          >
            Ready to Build?
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-[36px] sm:text-[48px] lg:text-[58px] font-extrabold text-white leading-[1.1] mb-6"
          >
            Done stacking SaaS subscriptions?
            <br />
            Let&apos;s build your custom Amazon seller tool.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-[17px] leading-relaxed text-white max-w-[720px] mx-auto mb-10"
          >
            A 15-minute demo call. No pitch deck. We map your ops, your
            current SaaS spend, and what your custom Amazon seller
            software could look like typically shipped in 4 weeks, not 4
            quarters.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="#hero-form"
            onClick={scrollToHeroForm}
            whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-flex items-center gap-2.5 rounded-xl bg-white px-10 py-4 text-[17px] font-bold text-[#1727A2] transition-colors hover:bg-blue-50 cursor-pointer mb-10"
          >
            Book Free Demo Now
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M4 9H14M14 9L9.5 4.5M14 9L9.5 13.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>

          <motion.div
            variants={perksStagger}
            className="mx-auto flex max-w-[900px] flex-col items-center gap-3 text-white"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-10">
              {perksRow1.map((p) => (
                <PerkItem key={p} label={p} />
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-10">
              {perksRow2.map((p) => (
                <PerkItem key={p} label={p} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
