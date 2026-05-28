"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type FocusEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  hasDemoFormErrors,
  validateDemoForm,
  type DemoFormData,
  type DemoFormErrors,
} from "@/lib/validation/demo-form";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_NOTIFY_TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_NOTIFY_TEMPLATE ?? "";
const EMAILJS_CONFIRM_TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_CONFIRM_TEMPLATE ?? "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

const INITIAL_FORM: DemoFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  companyName: "",
};

const inputBase =
  "bg-gray-50 border rounded-lg px-4 py-3 text-[14px] w-full focus:outline-none focus:ring-1 transition placeholder-gray-400";
const inputValid =
  "border-gray-200 focus:border-[#1727A2] focus:ring-[#1727A2]";
const inputInvalid =
  "border-red-400 focus:border-red-500 focus:ring-red-500 bg-red-50/40";

function fieldClass(hasError: boolean) {
  return `${inputBase} ${hasError ? inputInvalid : inputValid}`;
}

const heroMeshStyles = `
  @keyframes heroBlobDrift1 {
    0% { transform: translate3d(0, 0, 0) scale(1); }
    25% { transform: translate3d(60px, 40px, 0) scale(1.08); }
    50% { transform: translate3d(90px, 20px, 0) scale(1.12); }
    75% { transform: translate3d(40px, -30px, 0) scale(1.06); }
    100% { transform: translate3d(0, 0, 0) scale(1); }
  }
  @keyframes heroBlobDrift2 {
    0% { transform: translate3d(0, 0, 0) scale(1); }
    25% { transform: translate3d(-70px, 50px, 0) scale(1.08); }
    50% { transform: translate3d(-100px, 25px, 0) scale(1.12); }
    75% { transform: translate3d(-45px, -40px, 0) scale(1.05); }
    100% { transform: translate3d(0, 0, 0) scale(1); }
  }
  @keyframes heroBlobDrift3 {
    0% { transform: translate3d(0, 0, 0) scale(1); }
    25% { transform: translate3d(-50px, -40px, 0) scale(1.06); }
    50% { transform: translate3d(70px, -70px, 0) scale(1.1); }
    75% { transform: translate3d(90px, -25px, 0) scale(1.08); }
    100% { transform: translate3d(0, 0, 0) scale(1); }
  }
  @keyframes heroBlobDrift4 {
    0% { transform: translate3d(0, 0, 0) scale(1); }
    33% { transform: translate3d(50px, -55px, 0) scale(1.08); }
    66% { transform: translate3d(-60px, 35px, 0) scale(1.05); }
    100% { transform: translate3d(0, 0, 0) scale(1); }
  }
  .hero-mesh-bg {
    background: linear-gradient(135deg, #ffffff 0%, #f8faff 50%, #faf8ff 100%);
    overflow: hidden;
  }
  .hero-mesh-layer {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .hero-mesh-blob {
    position: absolute;
    border-radius: 9999px;
    filter: blur(96px);
    will-change: transform;
  }
  .hero-mesh-blob-1 {
    top: -15%;
    left: -5%;
    width: min(580px, 55vw);
    height: min(580px, 55vw);
    background: rgba(224, 231, 255, 0.34);
    animation: heroBlobDrift1 11s ease-in-out infinite;
  }
  .hero-mesh-blob-2 {
    top: -5%;
    right: -8%;
    width: min(540px, 50vw);
    height: min(540px, 50vw);
    background: rgba(243, 240, 255, 0.36);
    animation: heroBlobDrift2 13s ease-in-out infinite;
    animation-delay: -4s;
  }
  .hero-mesh-blob-3 {
    bottom: -18%;
    left: 22%;
    width: min(500px, 46vw);
    height: min(500px, 46vw);
    background: rgba(219, 234, 254, 0.32);
    animation: heroBlobDrift3 10s ease-in-out infinite;
    animation-delay: -2s;
  }
  .hero-mesh-blob-4 {
    top: 35%;
    left: 42%;
    width: min(420px, 40vw);
    height: min(420px, 40vw);
    background: rgba(250, 248, 255, 0.34);
    animation: heroBlobDrift4 12s ease-in-out infinite;
    animation-delay: -6s;
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-mesh-blob { animation: none !important; }
  }
`;

const easeOut = [0.22, 1, 0.36, 1] as const;

const heroStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

const formReveal = {
  hidden: { opacity: 0, x: 36, scale: 0.97 },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.75, ease: easeOut, delay: 0.18 },
  },
};

const avatarReveal = {
  hidden: { opacity: 0, scale: 0.5 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: easeOut, delay: 0.5 + i * 0.07 },
  }),
};

const starReveal = {
  hidden: { opacity: 0, scale: 0 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: easeOut, delay: 0.82 + i * 0.05 },
  }),
};

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const motionState = reduceMotion ? "show" : "hidden";
  const motionAnimate = "show";
  const avatarColors = ["#1727A2", "#7C3AED", "#DB2777", "#D97706", "#059669"];
  const avatarInitials = ["RS", "EF", "CG", "JA", "M"];

  const [form, setForm] = useState<DemoFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof DemoFormData, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const updateField = (field: keyof DemoFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSubmitStatus("idle");

    if (touched[field]) {
      const nextErrors = validateDemoForm({ ...form, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof DemoFormData) => (e: FocusEvent<HTMLInputElement>) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateDemoForm({ ...form, [field]: e.target.value });
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus("idle");

    const validationErrors = validateDemoForm(form);
    setErrors(validationErrors);
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      companyName: true,
    });

    if (hasDemoFormErrors(validationErrors)) {
      return;
    }

    if (
      !EMAILJS_SERVICE_ID ||
      !EMAILJS_NOTIFY_TEMPLATE ||
      !EMAILJS_CONFIRM_TEMPLATE ||
      !EMAILJS_PUBLIC_KEY
    ) {
      setSubmitStatus("error");
      setSubmitMessage("Form is temporarily unavailable. Please try again later.");
      return;
    }

    setIsSubmitting(true);

    try {
      const fullName = [form.firstName, form.lastName].filter(Boolean).join(" ");

      let userIp = "Not available";
      try {
        const ipRes = await fetch("https://api.ipify.org?format=json");
        const ipData = (await ipRes.json()) as { ip: string };
        userIp = ipData.ip;
      } catch {
        // silently fall back to "Not available"
      }

      const templateParams = {
        from_name: fullName,
        first_name: form.firstName || "there",
        email: form.email,
        phone: form.phone || "Not provided",
        company: form.companyName || "Not provided",
        user_ip: userIp,
      };

      await Promise.all([
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_NOTIFY_TEMPLATE, templateParams, EMAILJS_PUBLIC_KEY),
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_CONFIRM_TEMPLATE, templateParams, EMAILJS_PUBLIC_KEY),
      ]);

      setSubmitStatus("success");
      setSubmitMessage("Thank you! We received your inquiry and will be in touch within one business day.");
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch {
      setSubmitStatus("error");
      setSubmitMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: heroMeshStyles }} />
      <section id="hero" className="hero-mesh-bg relative">
        <div className="hero-mesh-layer" aria-hidden>
          <div className="hero-mesh-blob hero-mesh-blob-1" />
          <div className="hero-mesh-blob hero-mesh-blob-2" />
          <div className="hero-mesh-blob hero-mesh-blob-3" />
          <div className="hero-mesh-blob hero-mesh-blob-4" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">

          {/* ── Left column ── */}
          <motion.div
            className="flex-1 lg:max-w-[55%]"
            variants={heroStagger}
            initial={motionState}
            animate={motionAnimate}
          >
            {/* Eyebrow */}
            <motion.p
              variants={fadeUp}
              className="font-mono text-[13px] tracking-tight mb-6"
            >
              <span className="font-medium text-[#1727A2]">USA</span>
              <span className="text-slate-400"> | </span>
              <span className="text-slate-500">
                Trusted by 100+ US Amazon sellers since 2017
              </span>
            </motion.p>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-[36px] sm:text-[48px] lg:text-[59.2px] font-bold tracking-tight text-slate-900 leading-[1.1] mb-5"
            >
              Automate Your
              <br />
              Amazon Operations
              <br />
              with Advanced
              <br />
              <span className="text-gradient-brand">
                SP-API Integration
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              className="text-[16px] sm:text-[17px] leading-[1.65] text-slate-500 mb-8 max-w-[500px]"
            >
              We build custom Amazon seller platforms:{" "}
              <strong className="text-slate-700 font-semibold">SP-API</strong> integrated,
              AI-assisted, and built specifically for your workflow. Most clients are fully
              operational within 4-6 weeks.
            </motion.p>

            {/* Social proof */}
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <div className="flex -space-x-2 shrink-0">
                {avatarColors.map((color, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={avatarReveal}
                    initial={motionState}
                    animate={motionAnimate}
                    whileHover={reduceMotion ? undefined : { y: -3, scale: 1.08, zIndex: 10 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white relative"
                    style={{ backgroundColor: color }}
                  >
                    {avatarInitials[i]}
                  </motion.div>
                ))}
              </div>
              <div>
                <p className="text-[13px] text-slate-500 leading-snug">
                  Trusted by 100+ US sellers, agencies &amp; aggregators
                </p>
                <div className="flex items-center gap-1.5 mt-1">
                  {[1, 2, 3, 4, 5].map((s, i) => (
                    <motion.svg
                      key={s}
                      custom={i}
                      variants={starReveal}
                      initial={motionState}
                      animate={motionAnimate}
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="#FBBF24"
                    >
                      <path d="M6.5 1L7.986 4.725H12L8.986 7.05L10.09 11L6.5 8.75L2.91 11L4.014 7.05L1 4.725H5.014L6.5 1Z" />
                    </motion.svg>
                  ))}
                  <span className="text-[13px] text-slate-500">5.0 · Verified client reviews</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right column — Form card ── */}
          <motion.div
            id="hero-form"
            className="w-full shrink-0 scroll-mt-[var(--header-offset)] lg:w-[420px]"
            variants={formReveal}
            initial={motionState}
            animate={motionAnimate}
          >
            <motion.div
              className="bg-white shadow-[0_20px_60px_rgba(23,39,162,0.12)] rounded-3xl overflow-hidden"
              whileHover={
                reduceMotion
                  ? undefined
                  : { boxShadow: "0 24px 70px rgba(23,39,162,0.16)", y: -2 }
              }
              transition={{ duration: 0.35, ease: easeOut }}
            >
              <motion.div
                className="h-1.5 bg-[#1727A2] origin-left"
                initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: easeOut, delay: 0.35 }}
              />
              <div className="p-8">
                <motion.h2
                  className="text-[22px] font-bold text-slate-900 mb-1"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: easeOut, delay: 0.42 }}
                >
                  Get Your Free Demo
                </motion.h2>
                <motion.p
                  className="text-[14px] text-slate-500 mb-6 leading-relaxed"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: easeOut, delay: 0.5 }}
                >
                  Fill in your details and we&apos;ll set up a personalised live demo of what your
                  custom ecommerce software development would look like, no pitch deck, just your
                  actual ops on screen.
                </motion.p>

                <AnimatePresence mode="wait">
                  {submitStatus === "success" && (
                    <motion.div
                      key="success"
                      role="status"
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      transition={{ duration: 0.3, ease: easeOut }}
                      className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[13px] text-green-800 overflow-hidden"
                    >
                      {submitMessage}
                    </motion.div>
                  )}

                  {submitStatus === "error" && (
                    <motion.div
                      key="error"
                      role="alert"
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      transition={{ duration: 0.3, ease: easeOut }}
                      className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700 overflow-hidden"
                    >
                      {submitMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
                  {/* Row 1 */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        placeholder="John"
                        value={form.firstName}
                        onChange={(e) => updateField("firstName", e.target.value)}
                        onBlur={handleBlur("firstName")}
                        aria-invalid={Boolean(errors.firstName)}
                        aria-describedby={errors.firstName ? "firstName-error" : undefined}
                        className={fieldClass(Boolean(errors.firstName))}
                      />
                      {errors.firstName && (
                        <p id="firstName-error" className="mt-1 text-[12px] text-red-600">
                          {errors.firstName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        placeholder="Smith"
                        value={form.lastName}
                        onChange={(e) => updateField("lastName", e.target.value)}
                        onBlur={handleBlur("lastName")}
                        aria-invalid={Boolean(errors.lastName)}
                        aria-describedby={errors.lastName ? "lastName-error" : undefined}
                        className={fieldClass(Boolean(errors.lastName))}
                      />
                      {errors.lastName && (
                        <p id="lastName-error" className="mt-1 text-[12px] text-red-600">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Work email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@yourstore.com"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      onBlur={handleBlur("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={fieldClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-[12px] text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="(555) 000-0000"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        onBlur={handleBlur("phone")}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className={fieldClass(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1 text-[12px] text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                      >
                        Company Name
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        placeholder="Your Amazon brand"
                        value={form.companyName}
                        onChange={(e) => updateField("companyName", e.target.value)}
                        onBlur={handleBlur("companyName")}
                        aria-invalid={Boolean(errors.companyName)}
                        aria-describedby={errors.companyName ? "companyName-error" : undefined}
                        className={fieldClass(Boolean(errors.companyName))}
                      />
                      {errors.companyName && (
                        <p id="companyName-error" className="mt-1 text-[12px] text-red-600">
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={reduceMotion || isSubmitting ? undefined : { scale: 1.02, y: -1 }}
                    whileTap={reduceMotion || isSubmitting ? undefined : { scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    className="w-full bg-[#1727A2] text-white py-3.5 rounded-xl text-[15px] font-semibold hover:bg-[#121F7A] transition-colors cursor-pointer mt-1 shadow-[0_4px_14px_rgba(23,39,162,0.28)] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Book Free Demo"}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
    </>
  );
}
