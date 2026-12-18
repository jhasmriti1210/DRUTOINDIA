import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

/**
 * THEME TOKENS — Swap with your exact drutoindia.com hex codes.
 */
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

/**
 * IMAGE SLOTS — Direct live URLs (no local /public/images/ folder needed).
 */
const IMAGES = {
  cta: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?fm=jpg&q=80&w=2600&auto=format&fit=crop",
  hero: "https://images.unsplash.com/photo-1768731764924-b28d34aaadfc?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  heritageTextiles:
    "https://www.cms.adityabirla.com/uploads/championing_indias_handloom_artisans_tn_832e23a8b4.webp",
  heritageSustainable:
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageJewellery:
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageHandicrafts:
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageSpices:
    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageLeather:
    "https://images.unsplash.com/photo-1473188588951-666fce8e7c68?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageAyush:
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageEngineering:
    "https://cdn.shopify.com/s/files/1/0503/5442/1920/files/4-min_480x480.png?v=1706601458",
  capFactory: "https://www.mmindia.co.in/files/2022/julyaugust/Blog_01.jpg",
  capQC:
    "https://goaudits.com/wp-content/uploads/2025/04/Quality-Control-Inspection-Report.jpg",
  capAtlas:
    "https://www.dgcrane.com/wp-content/uploads/2024/05/1Port-Crane-navigation-chart-scaled.jpg?w=1000",
  capFreight:
    "https://etimg.etb2bimg.com/thumb/msid-132511326,imgsize-112392,width-1200,height=627,overlay-etsupplychain,resizemode-75/news/logistics-and-transport/indias-container-ports-accelerate-as-major-hubs-surge-ahead-coal-declines-and-iron-ore-rebounds.jpg",
  advantage:
    "https://goaudits.com/wp-content/uploads/2025/04/Quality-Control-Inspection-Report.jpg",
};

/**
 * Reusable 3D Tilt Card with smooth mouse tracking & specular glare
 */
function TiltCard({
  children,
  className = "",
  style = {},
  maxTilt = 8,
  glare = true,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]),
    springConfig,
  );
  const glareX = useSpring(
    useTransform(x, [-0.5, 0.5], [0, 100]),
    springConfig,
  );
  const glareY = useSpring(
    useTransform(y, [-0.5, 0.5], [0, 100]),
    springConfig,
  );

  // Declared at top level to comply with React Rules of Hooks
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 55%)`,
  );

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          ...style,
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        {glare && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: glareBg,
              transform: "translateZ(1px)",
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/**
 * STAGE 1: Historical Foundations -> All 8 Industry Sectors
 */
const HERITAGE_MILESTONES = [
  {
    era: "c. 2500 BCE · Textiles & Apparel",
    title: "The Indus Cotton Pioneers",
    description:
      "The Indus Valley was among the first to spin, weave, and dye cotton—founding India’s global textile legacy.",
    image: IMAGES.heritageTextiles,
  },
  {
    era: "1730 · Khejarli · Sustainable Packaging",
    title: "Khejarli 1730: Early Forest Conservation",
    description:
      "The Bishnoi stand in Khejarli championed tree preservation—a mindset alive today in India’s tree-free bagasse and fiber packaging.",
    image: IMAGES.heritageSustainable,
  },
  {
    era: "Surat, Gujarat · Jewellery",
    title: "Where the World’s Diamonds Shine",
    description:
      "Surat cuts and polishes most of the world’s diamonds, pairing with Jaipur’s colored gemstones to supply global collections.",
    image: IMAGES.heritageJewellery,
  },
  {
    era: "Jaipur, Rajasthan · Handicrafts & Décor",
    title: "Crafted in the Pink City",
    description:
      "Jaipur’s master artisans—alongside Jodhpur and Moradabad—turn block printing, carved stone, and metalwork into global décor.",
    image: IMAGES.heritageHandicrafts,
  },
  {
    era: "Malabar Coast, Kerala · Spices & Wellness",
    title: "The Original Spice Route",
    description:
      "For millennia, Kerala drew global traders for black pepper, cardamom, and turmeric—now exported as lab-tested superfoods.",
    image: IMAGES.heritageSpices,
  },
  {
    era: "Agra, UP · Leather & Light Engineering",
    title: "Heritage of Fine Finishing",
    description:
      "Alongside Kanpur’s tanneries and Jalandhar’s toolmakers, Agra delivers durable leather goods and hardware at global scale.",
    image: IMAGES.heritageLeather,
  },
  {
    era: "c. 1500 BCE · Ayush & Personal Care",
    title: "Roots of Ayurveda",
    description:
      "Ancient texts documented thousands of herbs and botanical oils centuries before modern clean-label skincare existed.",
    image: IMAGES.heritageAyush,
  },
  {
    era: "New Delhi · Engineering & Auto Parts",
    title: "Delhi’s 1,600-Year-Old Iron Pillar",
    description:
      "Standing outdoors with minimal rust, the Iron Pillar reflects the metallurgy precision driving India’s modern engineering hubs.",
    image: IMAGES.heritageEngineering,
  },
];

/**
 * STAGE 2: Our Vision -> Bridging heritage into structured global trade
 */
const VISION_PILLARS = [
  {
    step: "Past",
    title: "Capability was never missing",
    text: "India has always had skilled makers, raw materials, and competitive production depth.",
  },
  {
    step: "Gap",
    title: "Global buyers needed trust",
    text: "Fragmented vendors, inconsistent QC, and export paperwork kept great factories hidden.",
  },
  {
    step: "Druto India",
    title: "One accountable bridge",
    text: "We connect India’s industrial heritage to modern buyers with managed, transparent execution.",
  },
];

/**
 * STAGE 3: Druto India Execution Today
 */
const MODERN_CAPABILITIES = [
  { label: "Sourcing", title: "Vetted Factories", image: IMAGES.capFactory },
  { label: "Quality", title: "On-Ground QC", image: IMAGES.capQC },
  { label: "Logistics", title: "CHA & Freight", image: IMAGES.capFreight },
  { label: "Tracking", title: "Atlas Milestones", image: IMAGES.capAtlas },
];

const SCALE_METRICS = [
  { value: "8+", label: "Core verticals" },
  { value: "5-Step", label: "Managed pipeline" },
  { value: "NDA + QC", label: "Risk controls" },
  { value: "Udyam", label: "Startup India recognized" },
];

const CLUSTERS = [
  {
    city: "Delhi NCR",
    state: "Delhi / UP / Haryana",
    focus: "Packaging, apparel, handicrafts & light engineering",
  },
  {
    city: "Ahmedabad & Surat",
    state: "Gujarat",
    focus: "Textiles, packaging, chemicals & engineering goods",
  },
  {
    city: "Mumbai & Pune",
    state: "Maharashtra",
    focus: "Auto parts, precision engineering & JNPT port gateway",
  },
  {
    city: "Chennai & Tiruppur",
    state: "Tamil Nadu",
    focus: "Apparel, leather, industrial goods & southern ports",
  },
  {
    city: "Jaipur & Jodhpur",
    state: "Rajasthan",
    focus: "Handicrafts, home décor, textiles & jewellery",
  },
  {
    city: "Bengaluru",
    state: "Karnataka",
    focus: "Apparel, precision components & wellness products",
  },
  {
    city: "Ludhiana & Jalandhar",
    state: "Punjab",
    focus: "Knitwear, hand tools & light engineering",
  },
  {
    city: "Kolkata",
    state: "West Bengal",
    focus: "Jute, leather goods, tea & eastern export corridor",
  },
];

const LOCAL_OFFICES = [
  {
    city: "New Delhi",
    region: "Okhla Phase III · Headquarters",
    role: "Sourcing desk, buyer coordination & export documentation",
  },
];

export default function WhyIndiaPage() {
  return (
    <main
      className="min-h-screen overflow-x-clip antialiased"
      style={{ backgroundColor: THEME.bgPrimary, color: THEME.textPrimary }}
    >
      {/* 1. HERO: Opening the Historical -> Modern Arc */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: THEME.bgDark }}
      >
        <motion.img
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          src={IMAGES.hero}
          alt="Ancient Indian carved sandstone heritage architecture"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <motion.div
          animate={{ y: [-12, 12, -12], x: [-6, 6, -6] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: THEME.accent }}
        />
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-teal-400/15 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          {/* Left Side — 50% */}
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-300 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
              Why India · Druto India
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[1.08]"
            >
              Made in India, long before the modern factory.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-lg text-slate-300"
            >
              India has shaped materials and supplied global trade for
              centuries. Druto India turns that legacy into reliable,
              factory-to-port execution for today’s buyers.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact?tab=buyer"
                className="rounded-xl px-7 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5 active:scale-[0.98]"
                style={{ backgroundColor: THEME.accent }}
              >
                Request a Quote
              </Link>
              <Link
                to="/msme-buyers"
                className="rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-medium text-white shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/15 active:scale-[0.98]"
              >
                Explore Our Vision
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side — 50% (Floating 3D Showcase Stack) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <TiltCard maxTilt={10} className="group">
              <div className="relative rounded-3xl border border-white/15 bg-white/10 p-5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                <div
                  className="overflow-hidden rounded-2xl border border-white/10"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <img
                    src={IMAGES.capFactory}
                    alt="Indian manufacturing floor"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div
                  className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white"
                  style={{ transform: "translateZ(35px)" }}
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-teal-300">
                      Heritage → Execution
                    </p>
                    <p className="text-sm font-semibold">
                      Built for Global Trade
                    </p>
                  </div>
                  <div className="rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-200">
                    QC Verified
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      {/* 2. HISTORY: Full-Width Background Image Bands with Text Overlay */}
      <section
        className="border-b"
        style={{ backgroundColor: THEME.bgPrimary, borderColor: THEME.border }}
      >
        <div className="border-b py-20" style={{ borderColor: THEME.border }}>
          <div className="mx-auto max-w-6xl px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-8"
                  style={{ backgroundColor: THEME.accent }}
                />
                <p
                  className="text-[20px] font-extrabold uppercase tracking-[0.24em]"
                  style={{ color: THEME.accent }}
                >
                  01 · The History
                </p>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-bold tracking-[-0.02em] text-slate-900 sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
                A long story in Indian making
              </h2>
              <p
                className="mt-4 max-w-xl text-[15px] leading-[1.7] sm:text-base"
                style={{ color: THEME.textSecondary }}
              >
                Eight sectors showing how India’s craft and trade traditions
                evolved into today’s export manufacturing base.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Stacked Image + Text Overlay Rows */}
        <div className="w-full divide-y divide-white/10">
          {HERITAGE_MILESTONES.map((item, idx) => {
            const alignRight = idx % 2 !== 0;

            return (
              <motion.article
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="group relative flex min-h-[420px] w-full items-center overflow-hidden bg-[#0B1220] md:min-h-[500px]"
              >
                {/* Full-Width Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Editorial Gradient Scrim for sharp text contrast */}
                <div
                  className={`absolute inset-0 ${
                    alignRight
                      ? "bg-gradient-to-l from-[#0B1220]/90 via-[#0B1220]/65 to-[#0B1220]/25"
                      : "bg-gradient-to-r from-[#0B1220]/90 via-[#0B1220]/65 to-[#0B1220]/25"
                  }`}
                />

                {/* Text Content Directly Over Image */}
                <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
                  <div
                    className={`max-w-xl ${
                      alignRight ? "md:ml-auto md:text-right" : ""
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 ${
                        alignRight ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="font-mono text-lg font-semibold tabular-nums tracking-wider text-teal-300">
                        0{idx + 1}
                      </span>
                      <span className="h-px w-6 shrink-0 bg-white/35" />
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-200 sm:text-sm">
                        {item.era}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl md:text-[2.6rem] md:leading-[1.12]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-[1.8] text-slate-200 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 3. THE BRIDGE: Connecting History -> Vision -> Druto India */}
      <section
        className="relative overflow-hidden border-b py-24 md:py-28"
        style={{ backgroundColor: THEME.bgSurface, borderColor: THEME.border }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-px w-8"
                style={{ backgroundColor: THEME.accent }}
              />
              <p
                className="text-[20px] font-extrabold uppercase tracking-[0.24em]"
                style={{ color: THEME.accent }}
              >
                02 · Our Vision
              </p>
            </div>
            <h2
              className="mt-4 font-serif text-3xl font-bold tracking-[-0.02em] sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
              style={{ color: THEME.textPrimary }}
            >
              From heritage to modern execution
            </h2>
            <p
              className="mt-4 max-w-2xl text-[15px] leading-[1.75] sm:text-base"
              style={{ color: THEME.textSecondary }}
            >
              Our vision is simple: make sourcing from India as predictable and
              transparent as ordering domestically—honoring the skill of Indian
              makers while meeting modern global supply standards.
            </p>
          </motion.div>

          <div className="relative mt-16">
            <div
              className="pointer-events-none absolute left-10 right-10 top-10 hidden h-px md:block"
              style={{
                background: `linear-gradient(90deg, ${THEME.border}, ${THEME.accent}, ${THEME.bgDark})`,
              }}
            />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="relative grid gap-6 md:grid-cols-3 md:items-stretch"
            >
              {VISION_PILLARS.map((pillar, i) => {
                const isDruto = i === 2;

                return (
                  <motion.div
                    key={pillar.step}
                    variants={fadeUp}
                    className="h-full"
                  >
                    <TiltCard maxTilt={5} className="group h-full">
                      <article
                        className="relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-shadow duration-300 sm:p-9"
                        style={{
                          backgroundColor: isDruto
                            ? THEME.bgDark
                            : THEME.bgPrimary,
                          borderColor: isDruto
                            ? "rgba(94,234,212,0.22)"
                            : THEME.border,
                          color: isDruto ? "#FFFFFF" : THEME.textPrimary,
                          boxShadow: isDruto
                            ? "0 24px 60px -18px rgba(15,23,42,0.45)"
                            : "0 14px 34px -14px rgba(15,23,42,0.1)",
                        }}
                      >
                        {isDruto && (
                          <div
                            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl"
                            style={{ backgroundColor: THEME.accent }}
                          />
                        )}

                        <div
                          className="relative flex items-center justify-between"
                          style={{ transform: "translateZ(18px)" }}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-semibold tabular-nums"
                              style={{
                                backgroundColor: isDruto
                                  ? "rgba(20,184,166,0.18)"
                                  : THEME.bgSurface,
                                color: isDruto ? "#5EEAD4" : THEME.accent,
                                border: `1px solid ${
                                  isDruto
                                    ? "rgba(94,234,212,0.35)"
                                    : THEME.border
                                }`,
                              }}
                            >
                              0{i + 1}
                            </span>
                            <span
                              className="text-[11px] font-bold uppercase tracking-[0.22em]"
                              style={{
                                color: isDruto ? "#5EEAD4" : THEME.accent,
                              }}
                            >
                              {pillar.step}
                            </span>
                          </div>

                          {!isDruto && (
                            <span
                              className="hidden text-sm opacity-45 md:inline"
                              style={{ color: THEME.textSecondary }}
                            >
                              →
                            </span>
                          )}
                        </div>

                        <div
                          className="my-6 h-px w-full"
                          style={{
                            backgroundColor: isDruto
                              ? "rgba(255,255,255,0.1)"
                              : THEME.border,
                          }}
                        />

                        <div
                          className="relative flex flex-1 flex-col"
                          style={{ transform: "translateZ(22px)" }}
                        >
                          <h3 className="font-serif text-2xl font-medium tracking-[-0.015em] leading-[1.2]">
                            {pillar.title}
                          </h3>
                          <p
                            className="mt-4 text-[15px] leading-[1.75]"
                            style={{
                              color: isDruto ? "#CBD5E1" : THEME.textSecondary,
                            }}
                          >
                            {pillar.text}
                          </p>

                          {isDruto && (
                            <div className="mt-auto pt-7">
                              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
                                <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                                Managed End-to-End
                              </span>
                            </div>
                          )}
                        </div>
                      </article>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. DRUTO INDIA TODAY: Execution on the ground */}
      <section
        className="relative overflow-hidden border-b py-24 md:py-28"
        style={{ backgroundColor: THEME.bgPrimary, borderColor: THEME.border }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-8"
                  style={{ backgroundColor: THEME.accent }}
                />
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: THEME.accent }}
                >
                  03 · Druto India Today
                </p>
              </div>
              <h2
                className="mt-4 font-serif text-3xl font-medium tracking-[-0.02em] sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
                style={{ color: THEME.textPrimary }}
              >
                How we carry this forward
              </h2>
              <p
                className="mt-4 max-w-xl text-[15px] leading-[1.75] sm:text-base"
                style={{ color: THEME.textSecondary }}
              >
                Four operational pillars that turn India’s manufacturing
                capacity into predictable, export-ready delivery.
              </p>
            </div>

            <p
              className="hidden text-xs font-semibold uppercase tracking-[0.2em] md:block"
              style={{ color: THEME.textSecondary }}
            >
              Factory Gate → Destination Port
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {MODERN_CAPABILITIES.map((cap, idx) => (
              <motion.div key={cap.title} variants={fadeUp} className="h-full">
                <TiltCard maxTilt={8} className="group h-full">
                  <article className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-slate-900/10 bg-slate-950 shadow-[0_20px_48px_-16px_rgba(15,23,42,0.32)] transition-shadow duration-500 group-hover:shadow-[0_32px_68px_-16px_rgba(15,118,110,0.38)]">
                    <img
                      src={cap.image}
                      alt={cap.title}
                      className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 ease-out group-hover:scale-110 group-hover:opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/30 to-[#0B1220]/15" />

                    <div
                      className="absolute left-5 right-5 top-5 flex items-center justify-between"
                      style={{ transform: "translateZ(24px)" }}
                    >
                      <span className="rounded-full border border-white/20 bg-slate-950/45 px-3 py-1 font-mono text-[11px] font-medium tabular-nums text-white backdrop-blur-md">
                        0{idx + 1}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-200/90">
                        {cap.label}
                      </span>
                    </div>

                    <div
                      className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-slate-950/50 p-5 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-teal-300/35 group-hover:bg-slate-950/65"
                      style={{ transform: "translateZ(30px)" }}
                    >
                      <h3 className="font-serif text-xl font-medium tracking-[-0.01em] leading-snug">
                        {cap.title}
                      </h3>
                      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-teal-300">
                          {cap.label}
                        </span>
                        <span className="text-xs text-white/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-teal-300">
                          →
                        </span>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Operating Framework (Rich Dark 3D Contrast Band) */}
      <section
        className="relative overflow-hidden border-b py-24 md:py-28"
        style={{
          backgroundColor: THEME.bgDark,
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: THEME.accent }}
        />
        <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-teal-400/15 blur-3xl" />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-14 text-center"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-teal-400/70" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-teal-300">
                Operating Framework
              </p>
              <span className="h-px w-8 bg-teal-400/70" />
            </div>
            <h2 className="mt-4 font-serif text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
              Built on clear standards from day one
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SCALE_METRICS.map((m, idx) => (
              <motion.div key={m.label} variants={fadeUp} className="h-full">
                <TiltCard maxTilt={8} className="group h-full">
                  <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-8 text-center shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 group-hover:border-teal-400/45 group-hover:bg-white/[0.1] group-hover:shadow-[0_28px_60px_-14px_rgba(15,118,110,0.35)]">
                    <div
                      className="absolute inset-x-8 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, #5EEAD4, transparent)",
                      }}
                    />

                    <span
                      className="mb-4 rounded-full border border-teal-300/25 bg-teal-400/10 px-3 py-1 font-mono text-[11px] font-medium tabular-nums text-teal-300"
                      style={{ transform: "translateZ(14px)" }}
                    >
                      0{idx + 1}
                    </span>
                    <div
                      className="font-serif text-3xl font-medium tracking-tight text-white"
                      style={{ transform: "translateZ(24px)" }}
                    >
                      {m.value}
                    </div>
                    <p
                      className="mt-2.5 text-sm font-medium text-slate-300"
                      style={{ transform: "translateZ(16px)" }}
                    >
                      {m.label}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. Manufacturing Clusters (Top Export States We Source From) */}
      <section
        className="border-b py-24 md:py-28"
        style={{ backgroundColor: THEME.bgPrimary, borderColor: THEME.border }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-8"
                  style={{ backgroundColor: THEME.accent }}
                />
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: THEME.accent }}
                >
                  04 · Export Footprint
                </p>
              </div>
              <h2
                className="mt-4 font-serif text-3xl font-medium tracking-[-0.02em] sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
                style={{ color: THEME.textPrimary }}
              >
                Where the craft lives now
              </h2>
              <p
                className="mt-4 max-w-xl text-[15px] leading-[1.75] sm:text-base"
                style={{ color: THEME.textSecondary }}
              >
                We source directly from India’s leading export-producing states,
                where specialized clusters, raw materials, and port connectivity
                already exist.
              </p>
            </div>

            <div
              className="inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-medium md:self-auto"
              style={{
                backgroundColor: THEME.bgSurface,
                borderColor: THEME.border,
                color: THEME.textSecondary,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: THEME.accent }}
              />
              8 Key Export Hubs
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CLUSTERS.map((cluster, idx) => (
              <motion.div
                key={cluster.city}
                variants={fadeUp}
                className="h-full"
              >
                <TiltCard maxTilt={7} className="group h-full">
                  <article
                    className="flex h-full flex-col rounded-2xl border p-6 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] transition-all duration-300 group-hover:border-teal-600/45 group-hover:shadow-[0_22px_44px_-14px_rgba(15,118,110,0.22)]"
                    style={{
                      backgroundColor: THEME.bgSurface,
                      borderColor: THEME.border,
                    }}
                  >
                    <div
                      className="flex items-center justify-between"
                      style={{ transform: "translateZ(14px)" }}
                    >
                      <span
                        className="font-mono text-[11px] font-medium tabular-nums"
                        style={{ color: THEME.accent }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full opacity-50 transition-opacity group-hover:opacity-100"
                        style={{ backgroundColor: THEME.accent }}
                      />
                    </div>

                    <div
                      className="mt-4"
                      style={{ transform: "translateZ(20px)" }}
                    >
                      <h3
                        className="font-serif text-xl font-medium tracking-[-0.01em]"
                        style={{ color: THEME.textPrimary }}
                      >
                        {cluster.city}
                      </h3>
                      <p
                        className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em]"
                        style={{ color: THEME.accent }}
                      >
                        {cluster.state}
                      </p>
                    </div>

                    <div
                      className="my-4 h-px w-full"
                      style={{ backgroundColor: THEME.border }}
                    />
                    <p
                      className="text-xs leading-relaxed"
                      style={{
                        color: THEME.textSecondary,
                        transform: "translateZ(12px)",
                      }}
                    >
                      {cluster.focus}
                    </p>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. We are from here (New Delhi Headquarters Only) */}
      <section
        className="relative overflow-hidden border-b py-24 md:py-28"
        style={{ backgroundColor: THEME.bgSurface, borderColor: THEME.border }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="grid gap-12 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-7">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-8"
                  style={{ backgroundColor: THEME.accent }}
                />
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: THEME.accent }}
                >
                  05 · Local Presence
                </p>
              </div>
              <h2
                className="mt-4 font-serif text-3xl font-medium tracking-[-0.02em] sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
                style={{ color: THEME.textPrimary }}
              >
                We are from here, and we built Druto for these factories
              </h2>
              <p
                className="mt-5 max-w-xl text-[15px] leading-[1.8] sm:text-base"
                style={{ color: THEME.textSecondary }}
              >
                Great Indian manufacturers rarely get seen by global buyers.
                Operating from our New Delhi headquarters, we work on the ground
                to benchmark verified suppliers, audit quality, and move
                shipments cleanly from factory gate to port.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "On-Ground Sourcing",
                  "Verified Factories",
                  "Export Desk",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-4 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: THEME.bgPrimary,
                      borderColor: THEME.border,
                      color: THEME.textSecondary,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-5">
              {LOCAL_OFFICES.map((office) => (
                <TiltCard key={office.city} maxTilt={6} className="group">
                  <article
                    className="relative overflow-hidden rounded-3xl border p-8 text-white shadow-[0_28px_64px_-20px_rgba(15,23,42,0.45)] sm:p-10"
                    style={{
                      backgroundColor: THEME.bgDark,
                      borderColor: "rgba(94,234,212,0.2)",
                    }}
                  >
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl"
                      style={{ backgroundColor: THEME.accent }}
                    />

                    <div
                      className="relative flex items-center justify-between"
                      style={{ transform: "translateZ(16px)" }}
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                        Headquarters
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-500/10 px-3 py-1 text-[11px] font-medium text-teal-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                        India
                      </span>
                    </div>

                    <div
                      className="relative mt-6"
                      style={{ transform: "translateZ(24px)" }}
                    >
                      <h3 className="font-serif text-3xl font-medium tracking-[-0.015em] text-white">
                        {office.city}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-teal-200/90">
                        {office.region}
                      </p>
                    </div>

                    <div className="my-6 h-px w-full bg-white/10" />

                    <p
                      className="relative text-sm leading-relaxed text-slate-300"
                      style={{ transform: "translateZ(18px)" }}
                    >
                      {office.role}
                    </p>
                  </article>
                </TiltCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. Talk to a person (Cargo Port BG + Stacked Call/Channel Buttons) */}
      <section
        className="py-12 md:py-12"
        style={{ backgroundColor: THEME.bgPrimary }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <TiltCard maxTilt={2} className="group">
              <div
                className="relative overflow-hidden rounded-2xl border p-8 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.42)] sm:p-10 md:px-12 md:py-11"
                style={{
                  backgroundColor: THEME.bgDark,
                  borderColor: "rgba(94,234,212,0.22)",
                }}
              >
                {/* Background Image */}
                <img
                  src={IMAGES.cta}
                  alt="Druto India global export port logistics"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Deep Editorial Gradient Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1220]/95 via-[#0B1220]/82 to-[#0B1220]/55" />

                {/* Subtle Teal Ambient Glow */}
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-20 blur-3xl"
                  style={{ backgroundColor: THEME.accent }}
                />

                {/* Content Row */}
                <div className="relative z-10 flex w-full flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                  {/* Left: Concise Editorial Copy */}
                  <div className="max-w-md">
                    <div className="flex items-center gap-2.5">
                      <span className="h-px w-6 bg-teal-400/80" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                        Get in Touch
                      </p>
                    </div>
                    <h2 className="mt-2.5 font-serif text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
                      Talk to a person
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      Share your sourcing requirements—our New Delhi desk
                      typically replies within 1 working day.
                    </p>
                  </div>

                  {/* Right: Stacked Functional Button Group */}
                  <div className="relative z-20 w-full max-w-md pointer-events-auto">
                    {/* 1. Book a 20-minute call */}
                    <Link
                      to="/contact?tab=call"
                      className="flex w-full items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100 active:scale-[0.99]"
                    >
                      <svg
                        className="h-4 w-4 text-slate-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Schedule a 20-minute call
                    </Link>

                    {/* 2–4. WhatsApp | Email | Call */}
                    <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                      <a
                        href="https://wa.me/919220475166?text=Hi%20Druto%20India%2C%20I%20would%20like%20to%20discuss%20sourcing%20from%20India."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 rounded-md border border-white/25 bg-white/[0.06] px-3 py-2.5 text-xs font-medium text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/15 active:scale-[0.98] sm:text-sm"
                      >
                        <svg
                          className="h-4 w-4 shrink-0 text-slate-200"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                          />
                        </svg>
                        WhatsApp
                      </a>

                      <a
                        href="mailto:info@drutoindia.com?subject=Sourcing%20Inquiry%20-%20Druto%20India"
                        className="flex items-center justify-center gap-1.5 rounded-md border border-white/25 bg-white/[0.06] px-3 py-2.5 text-xs font-medium text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/15 active:scale-[0.98] sm:text-sm"
                      >
                        <svg
                          className="h-4 w-4 shrink-0 text-slate-200"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        Email
                      </a>

                      <a
                        href="tel:+919220475166"
                        className="flex items-center justify-center gap-1.5 rounded-md border border-white/25 bg-white/[0.06] px-3 py-2.5 text-xs font-medium text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/15 active:scale-[0.98] sm:text-sm"
                      >
                        <svg
                          className="h-4 w-4 shrink-0 text-slate-200"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                        Call
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
