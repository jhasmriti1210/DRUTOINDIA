import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const THEME = {
  bgPrimary: "#F8F7F4",
  bgSurface: "#FFFFFF",
  bgDark: "#0F172A",
  accent: "#0F766E",
  accentGlow: "rgba(20, 184, 166, 0.25)",
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  border: "#E2E8F0",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const UPCOMING_FEATURES = [
  {
    step: "01",
    title: "Verified Factory Directory",
    desc: "Filter audited Indian suppliers across all 8 verticals using standardized, country-specific parameters.",
  },
  {
    step: "02",
    title: "Live Order & QC Tracking",
    desc: "Track production milestones, pre-shipment inspection reports, and CHA clearance from one dashboard.",
  },
  {
    step: "03",
    title: "Document & Compliance Vault",
    desc: "Access invoices, packing lists, certificates of origin, and export documentation without email clutter.",
  },
];

export default function PlatformComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Connect to your backend API endpoint here later
    setSubmitted(true);
    setEmail("");
  };

  return (
    <main
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip antialiased"
      style={{ backgroundColor: THEME.bgDark, color: "#FFFFFF" }}
    >
      {/* Ambient Background Glows & Grid */}
      <motion.div
        animate={{ y: [-14, 14, -14], x: [-8, 8, -8] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: THEME.accent }}
      />
      <motion.div
        animate={{ y: [12, -12, 12] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 bottom-16 h-72 w-72 rounded-full bg-teal-400/15 blur-3xl"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Main Content */}
      <section className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="flex w-full flex-col items-center"
        >
          {/* Status Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 rounded-full border border-teal-400/30 bg-teal-500/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal-300" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-200">
              Platform · Coming Soon
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="mt-8 font-serif text-4xl font-medium tracking-[-0.02em] text-white sm:text-5xl md:text-6xl md:leading-[1.1]"
          >
            The Druto India Platform
            <span className="block text-teal-300">is almost here.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            We are building a single workspace for global procurement
            teams—combining verified Indian factories, live QC updates, and
            export documentation in one transparent view.
          </motion.p>

          {/* Early Access Form */}
          <motion.div variants={fadeUp} className="mt-10 w-full max-w-md">
            {submitted ? (
              <div className="rounded-xl border border-teal-400/35 bg-teal-500/10 px-5 py-4 text-sm font-medium text-teal-200 backdrop-blur-md">
                You’re on the early-access list. Our New Delhi desk will notify
                you at launch.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="flex-1 rounded-xl border border-white/20 bg-white/[0.07] px-4 py-3.5 text-sm text-white placeholder-slate-400 outline-none backdrop-blur-md transition focus:border-teal-400 focus:bg-white/[0.1]"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 active:scale-[0.98]"
                  style={{ backgroundColor: THEME.accent }}
                >
                  Notify Me
                </button>
              </form>
            )}
          </motion.div>

          {/* Preview Cards */}
          <motion.div
            variants={stagger}
            className="mt-16 grid w-full gap-5 text-left md:grid-cols-3"
          >
            {UPCOMING_FEATURES.map((item) => (
              <motion.article
                key={item.step}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md transition hover:border-teal-400/35 hover:bg-white/[0.08]"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-teal-300">
                  {item.step}
                </span>
                <h2 className="mt-3 font-serif text-lg font-medium text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </motion.article>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-14 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/contact?tab=call"
              className="min-w-[210px] rounded-xl bg-white px-7 py-3.5 text-center text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100 active:scale-[0.98]"
            >
              Schedule a 20-minute call
            </Link>
            <Link
              to="/"
              className="min-w-[180px] rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 text-center text-sm font-medium text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/15 active:scale-[0.98]"
            >
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
