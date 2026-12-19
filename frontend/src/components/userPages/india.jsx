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
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageJewellery:
    "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageHandicrafts:
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageSpices:
    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageLeather:
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageAyush:
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  heritageEngineering:
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?fm=jpg&q=80&w=2200&auto=format&fit=crop",
  capFactory:
    "https://images.unsplash.com/photo-1605600659908-0ef719419d41?fm=jpg&q=80&w=1600&auto=format&fit=crop",
  capQC:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?fm=jpg&q=80&w=1600&auto=format&fit=crop",
  capFreight:
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?fm=jpg&q=80&w=1600&auto=format&fit=crop",
  capAtlas:
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?fm=jpg&q=80&w=1600&auto=format&fit=crop",
  advantage:
    "https://goaudits.com/wp-content/uploads/2025/04/Quality-Control-Inspection-Report.jpg",
};

/**
 * Reusable 3D Tilt Card (smooth mouse tracking on desktop, flat & clean on touch)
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

  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 55%)`,
  );

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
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
            className="pointer-events-none absolute inset-0 hidden rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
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
 * STAGE 2: India Today — 4 fastest-growing Druto India sectors right now
 */
const MODERN_CAPABILITIES = [
  {
    label: "Packaging",
    title: "Compostable & Fiber Packaging",
    image: IMAGES.capFactory,
  },
  {
    label: "Engineering",
    title: "Precision & EV Components",
    image: IMAGES.capQC,
  },
  {
    label: "Textiles",
    title: "Sustainable Apparel & Fabrics",
    image: IMAGES.capFreight,
  },
  {
    label: "Ayush",
    title: "Clean-Label Herbal Wellness",
    image: IMAGES.capAtlas,
  },
];

const SCALE_METRICS = [
  {
    value: "$582B+",
    label: "Annual manufacturing output (FY26)",
    source: "Source: MoSPI / National Accounts",
  },
  {
    value: "$441B+",
    label: "Merchandise exports shipped globally",
    source: "Source: Ministry of Commerce & Industry",
  },
  {
    value: "27M+",
    label: "Skilled manufacturing workforce",
    source: "Source: PIB India",
  },
  {
    value: "24",
    label: "Core industrial sub-sectors",
    source: "Source: DPIIT / Make in India",
  },
];

const CLUSTERS = [
  // Batch 1 — First 8 (1 per sector)
  {
    city: "Tiruppur",
    state: "Tamil Nadu · Apparel SEZ",
    focus: "Knitted garments, cotton t-shirts & activewear",
  },
  {
    city: "Mundra SEZ",
    state: "Gujarat · Multi-Product SEZ",
    focus: "Compostable bagasse tableware, kraft & corrugated boxes",
  },
  {
    city: "SEEPZ, Mumbai",
    state: "Maharashtra · Gems & Jewellery SEZ",
    focus: "Diamond-studded gold, silver & fashion jewellery",
  },
  {
    city: "Moradabad SEZ",
    state: "Uttar Pradesh · Handicrafts SEZ",
    focus: "Brassware, metal home décor, lanterns & tabletop items",
  },
  {
    city: "CSEZ, Kochi",
    state: "Kerala · Spices & Food SEZ",
    focus: "Black pepper, cardamom, spice extracts & oleoresins",
  },
  {
    city: "Ranipet / Chennai",
    state: "Tamil Nadu · Leather SEZ",
    focus: "Finished leather, shoes, bags & accessories",
  },
  {
    city: "Baddi / Haridwar",
    state: "HP & Uttarakhand · Herbal Belt",
    focus: "Ayurvedic formulations, herbal oils, skincare & supplements",
  },
  {
    city: "Sri City SEZ",
    state: "Andhra Pradesh · Engineering / Auto",
    focus: "Precision auto components, machined metal parts & assemblies",
  },

  // Batch 2 — Next 8 (2nd per sector)
  {
    city: "Surat",
    state: "Gujarat · Textile Park & SEZ",
    focus: "Polyester/synthetic fabrics, sarees & home textiles",
  },
  {
    city: "Noida SEZ",
    state: "Uttar Pradesh · Multi-Product / Paper",
    focus: "Paper bags, molded fiber & eco-friendly food cartons",
  },
  {
    city: "Sitapura, Jaipur",
    state: "Rajasthan · Gems & Jewellery SEZ",
    focus: "Colored gemstones, semi-precious & imitation jewellery",
  },
  {
    city: "Jodhpur",
    state: "Rajasthan · Handicrafts & Woodcraft",
    focus: "Solid wood furniture, carved décor & iron-wood accents",
  },
  {
    city: "VSEZ, Visakhapatnam",
    state: "Andhra Pradesh · Agri / Food SEZ",
    focus: "Turmeric, chilli powder, dehydrated botanicals & superfoods",
  },
  {
    city: "Kanpur–Unnao / Agra",
    state: "Uttar Pradesh · Leather Zone",
    focus: "Saddlery, safety boots, belts & finished leather goods",
  },
  {
    city: "Pithampur, Indore",
    state: "Madhya Pradesh · Pharma / Herbal SEZ",
    focus: "Herbal extracts, personal care liquids & natural cosmetics",
  },
  {
    city: "Chakan / Pune",
    state: "Maharashtra · Auto & Engineering",
    focus: "Castings, forgings, fasteners & industrial auto parts",
  },
];

const LOCAL_OFFICES = [
  {
    city: "New Delhi",
    region: "Okhla Phase III",
    role: "Sourcing desk & Export Management",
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
        className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden"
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
          className="pointer-events-none absolute -right-24 top-16 h-60 w-60 rounded-full opacity-25 blur-3xl sm:h-80 sm:w-80"
          style={{ backgroundColor: THEME.accent }}
        />
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-24 bottom-10 h-52 w-52 rounded-full bg-teal-400/15 blur-3xl sm:h-64 sm:w-64"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 sm:py-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="flex flex-col items-center text-center"
          >
            <motion.h1
              variants={fadeUp}
              className="max-w-5xl text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl xl:max-w-none xl:text-6xl"
            >
              Made in India, long before the modern factory.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:mt-9 sm:text-lg"
            >
              India has shaped materials and supplied global trade for
              centuries. Druto India bridges cultural nuances and aligns values
              across borders with technology, simplifying every step of sourcing
              from India.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex w-full max-w-sm flex-col items-stretch justify-center gap-3.5 sm:mt-14 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-5"
            >
              <Link
                to="/contact?tab=call"
                className="w-full rounded-xl px-8 py-4 text-center text-sm font-medium text-white transition hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto sm:min-w-[230px] sm:px-9"
                style={{ backgroundColor: THEME.accent }}
              >
                Schedule a 20-minute call
              </Link>
              <Link
                to="/overseas-buyers"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-center text-sm font-medium text-white shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/15 active:scale-[0.98] sm:w-auto sm:min-w-[230px] sm:px-9"
              >
                Explore Our Vision
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. HISTORY: Full-Screen Background Image Bands with Text Overlay */}
      <section
        className="border-b"
        style={{ backgroundColor: THEME.bgPrimary, borderColor: THEME.border }}
      >
        <div
          className="border-b py-14 sm:py-20"
          style={{ borderColor: THEME.border }}
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-6 sm:w-8"
                  style={{ backgroundColor: THEME.accent }}
                />
                <p
                  className="text-sm font-extrabold uppercase tracking-[0.2em] sm:text-base sm:tracking-[0.24em] md:text-[20px]"
                  style={{ color: THEME.accent }}
                >
                  01 · The History
                </p>
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold tracking-[-0.02em] text-slate-900 sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
                A long story in Indian making
              </h2>
              <p
                className="mt-4 max-w-xl text-sm leading-[1.7] sm:text-base"
                style={{ color: THEME.textSecondary }}
              >
                Eight sectors showing how India’s craft and trade traditions
                evolved into today’s export manufacturing base.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Full-Width, Full-Screen Stacked Image + Text Overlay Rows */}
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
                className="group relative flex min-h-[82svh] w-full items-end overflow-hidden bg-[#0B1220] sm:min-h-[90svh] md:min-h-screen md:items-center"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Stronger bottom-up scrim on mobile, directional scrim on desktop */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/65 to-[#0B1220]/25 ${
                    alignRight
                      ? "md:bg-gradient-to-l md:from-[#0B1220]/90 md:via-[#0B1220]/60 md:to-[#0B1220]/20"
                      : "md:bg-gradient-to-r md:from-[#0B1220]/90 md:via-[#0B1220]/60 md:to-[#0B1220]/20"
                  }`}
                />

                <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
                  <div
                    className={`max-w-xl ${
                      alignRight ? "md:ml-auto md:text-right" : ""
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2.5 sm:gap-3 ${
                        alignRight ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="font-mono text-base font-semibold tabular-nums tracking-wider text-teal-300 sm:text-lg">
                        0{idx + 1}
                      </span>
                      <span className="h-px w-5 shrink-0 bg-white/35 sm:w-6" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-200 sm:text-sm sm:tracking-[0.18em]">
                        {item.era}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-serif text-3xl font-medium leading-[1.14] tracking-[-0.02em] text-white sm:mt-4 sm:text-5xl md:text-[3.25rem] md:leading-[1.1]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-[1.75] text-slate-200 sm:mt-5 sm:text-lg sm:leading-[1.8]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 3. INDIA TODAY: Four Sectors Leading India's Export Wave */}
      <section
        className="relative overflow-hidden border-b py-16 sm:py-20 md:py-28"
        style={{ backgroundColor: THEME.bgPrimary, borderColor: THEME.border }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-6 sm:w-8"
                  style={{ backgroundColor: THEME.accent }}
                />
                <p
                  className="text-sm font-extrabold uppercase tracking-[0.2em] sm:text-base sm:tracking-[0.24em] md:text-[20px]"
                  style={{ color: THEME.accent }}
                >
                  02 · India Today
                </p>
              </div>
              <h2
                className="mt-4 font-serif text-2xl font-medium tracking-[-0.02em] sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
                style={{ color: THEME.textPrimary }}
              >
                Four sectors leading India’s export wave
              </h2>
              <p
                className="mt-4 max-w-xl text-sm leading-[1.75] sm:text-base"
                style={{ color: THEME.textSecondary }}
              >
                From tree-free packaging to precision engineering, these four
                Druto verticals capture where global buyers are actively
                shifting volume today.
              </p>
            </div>

            <p
              className="hidden text-xs font-semibold uppercase tracking-[0.2em] md:block"
              style={{ color: THEME.textSecondary }}
            >
              Global Demand → Indian Supply
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          >
            {MODERN_CAPABILITIES.map((cap, idx) => (
              <motion.div key={cap.title} variants={fadeUp} className="h-full">
                <TiltCard maxTilt={8} className="group h-full">
                  <article className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-900/10 bg-slate-950 shadow-[0_20px_48px_-16px_rgba(15,23,42,0.32)] transition-shadow duration-500 group-hover:shadow-[0_32px_68px_-16px_rgba(15,118,110,0.38)] sm:aspect-[3/4] sm:rounded-3xl">
                    <img
                      src={cap.image}
                      alt={cap.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 ease-out group-hover:scale-110 group-hover:opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/30 to-[#0B1220]/15" />

                    <div
                      className="absolute left-4 right-4 top-4 flex items-center justify-between sm:left-5 sm:right-5 sm:top-5"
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
                      className="absolute inset-x-3.5 bottom-3.5 rounded-xl border border-white/15 bg-slate-950/50 p-4 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-teal-300/35 group-hover:bg-slate-950/65 sm:inset-x-4 sm:bottom-4 sm:rounded-2xl sm:p-5"
                      style={{ transform: "translateZ(30px)" }}
                    >
                      <h3 className="font-serif text-lg font-medium leading-snug tracking-[-0.01em] sm:text-xl">
                        {cap.title}
                      </h3>
                      <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2.5 sm:mt-3 sm:pt-3">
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

      {/* 4. India at Scale (Rich Dark 3D Contrast Band) */}
      <section
        className="relative overflow-hidden border-b py-16 sm:py-20 md:py-28"
        style={{
          backgroundColor: THEME.bgDark,
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="pointer-events-none absolute -left-32 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full opacity-20 blur-3xl sm:h-80 sm:w-80"
          style={{ backgroundColor: THEME.accent }}
        />
        <div className="pointer-events-none absolute -right-24 -top-20 h-56 w-56 rounded-full bg-teal-400/15 blur-3xl sm:h-72 sm:w-72" />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-10 text-center sm:mb-14"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-6 bg-teal-400/70 sm:w-8" />
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-teal-300 sm:text-base sm:tracking-[0.24em] md:text-[20px]">
                03 · India at Scale
              </p>
              <span className="h-px w-6 bg-teal-400/70 sm:w-8" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
              What India makes at global scale
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          >
            {SCALE_METRICS.map((m, idx) => (
              <motion.div key={m.label} variants={fadeUp} className="h-full">
                <TiltCard maxTilt={8} className="group h-full">
                  <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-6 text-center shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 group-hover:border-teal-400/45 group-hover:bg-white/[0.1] group-hover:shadow-[0_28px_60px_-14px_rgba(15,118,110,0.35)] sm:p-8">
                    <div
                      className="absolute inset-x-8 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, #5EEAD4, transparent)",
                      }}
                    />

                    <span
                      className="mb-3 rounded-full border border-teal-300/25 bg-teal-400/10 px-3 py-1 font-mono text-[11px] font-medium tabular-nums text-teal-300 sm:mb-4"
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
                      className="mt-2 text-sm font-medium text-slate-300 sm:mt-2.5"
                      style={{ transform: "translateZ(16px)" }}
                    >
                      {m.label}
                    </p>
                    <span
                      className="mt-4 w-full border-t border-white/10 pt-3 text-[11px] font-medium tracking-wide text-teal-200/75"
                      style={{ transform: "translateZ(12px)" }}
                    >
                      {m.source}
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Manufacturing Clusters (16 SEZs & Export Hubs — First 8 then 8) */}
      <section
        className="border-b py-16 sm:py-20 md:py-28"
        style={{ backgroundColor: THEME.bgPrimary, borderColor: THEME.border }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-6 sm:w-8"
                  style={{ backgroundColor: THEME.accent }}
                />
                <p
                  className="text-sm font-extrabold uppercase tracking-[0.2em] sm:text-base sm:tracking-[0.24em] md:text-[20px]"
                  style={{ color: THEME.accent }}
                >
                  04 · Export Footprint
                </p>
              </div>
              <h2
                className="mt-4 font-serif text-2xl font-medium tracking-[-0.02em] sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
                style={{ color: THEME.textPrimary }}
              >
                Where India Manufactures Today
              </h2>
              <p
                className="mt-4 max-w-xl text-sm leading-[1.75] sm:text-base"
                style={{ color: THEME.textSecondary }}
              >
                We source directly from India’s leading SEZs and
                export-producing clusters, where specialized skills, raw
                materials, and port connectivity already exist.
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
              16 Key SEZs &amp; Export Hubs
            </div>
          </motion.div>

          {/* Batch 1: First 8 Zones */}
          <div className="mt-10 sm:mt-14">
            <div className="mb-5 flex items-center gap-3 sm:mb-6">
              <span
                className="shrink-0 text-[11px] font-bold uppercase tracking-[0.22em]"
                style={{ color: THEME.accent }}
              >
                Primary Hubs · 01–08
              </span>
              <span
                className="h-px flex-1"
                style={{ backgroundColor: THEME.border }}
              />
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={stagger}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
            >
              {CLUSTERS.slice(0, 8).map((cluster, idx) => (
                <motion.div
                  key={cluster.city}
                  variants={fadeUp}
                  className="h-full"
                >
                  <TiltCard maxTilt={7} className="group h-full">
                    <article
                      className="flex h-full flex-col rounded-2xl border p-5 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] transition-all duration-300 group-hover:border-teal-600/45 group-hover:shadow-[0_22px_44px_-14px_rgba(15,118,110,0.22)] sm:p-6"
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
                          {String(idx + 1).padStart(2, "0")}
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
                          className="font-serif text-lg font-medium tracking-[-0.01em] sm:text-xl"
                          style={{ color: THEME.textPrimary }}
                        >
                          {cluster.city}
                        </h3>
                        <p
                          className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em]"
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

          {/* Batch 2: Next 8 Zones */}
          <div className="mt-10 sm:mt-14">
            <div className="mb-5 flex items-center gap-3 sm:mb-6">
              <span
                className="shrink-0 text-[11px] font-bold uppercase tracking-[0.22em]"
                style={{ color: THEME.accent }}
              >
                Secondary Hubs · 09–16
              </span>
              <span
                className="h-px flex-1"
                style={{ backgroundColor: THEME.border }}
              />
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={stagger}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
            >
              {CLUSTERS.slice(8, 16).map((cluster, idx) => (
                <motion.div
                  key={cluster.city}
                  variants={fadeUp}
                  className="h-full"
                >
                  <TiltCard maxTilt={7} className="group h-full">
                    <article
                      className="flex h-full flex-col rounded-2xl border p-5 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] transition-all duration-300 group-hover:border-teal-600/45 group-hover:shadow-[0_22px_44px_-14px_rgba(15,118,110,0.22)] sm:p-6"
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
                          {String(idx + 9).padStart(2, "0")}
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
                          className="font-serif text-lg font-medium tracking-[-0.01em] sm:text-xl"
                          style={{ color: THEME.textPrimary }}
                        >
                          {cluster.city}
                        </h3>
                        <p
                          className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em]"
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
        </div>
      </section>

      {/* 6. We are from here (New Delhi Headquarters Only) */}
      <section
        className="relative overflow-hidden border-b py-16 sm:py-20 md:py-28"
        style={{ backgroundColor: THEME.bgSurface, borderColor: THEME.border }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="grid gap-8 md:grid-cols-12 md:items-center md:gap-12"
          >
            <div className="md:col-span-7">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-6 sm:w-8"
                  style={{ backgroundColor: THEME.accent }}
                />
                <p
                  className="text-sm font-extrabold uppercase tracking-[0.2em] sm:text-base sm:tracking-[0.24em] md:text-[20px]"
                  style={{ color: THEME.accent }}
                >
                  05 · Local Presence
                </p>
              </div>
              <h2
                className="mt-4 font-serif text-2xl font-medium tracking-[-0.02em] sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
                style={{ color: THEME.textPrimary }}
              >
                We are from here, and we built Druto for these factories
              </h2>
              <p
                className="mt-4 max-w-xl text-sm leading-[1.8] sm:mt-5 sm:text-base"
                style={{ color: THEME.textSecondary }}
              >
                Druto verifies factories against our clearly defined,
                country-specific parameters—helping procurement teams source
                with complete transparency.
              </p>
            </div>

            <div className="md:col-span-5">
              {LOCAL_OFFICES.map((office) => (
                <TiltCard key={office.city} maxTilt={6} className="group">
                  <article
                    className="relative overflow-hidden rounded-2xl border p-6 text-white shadow-[0_28px_64px_-20px_rgba(15,23,42,0.45)] sm:rounded-3xl sm:p-10"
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
                      className="relative mt-2 sm:mt-6"
                      style={{ transform: "translateZ(24px)" }}
                    >
                      <h3 className="font-serif text-2xl font-medium tracking-[-0.015em] text-white sm:text-3xl">
                        {office.city}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-teal-200/90">
                        {office.region}
                      </p>
                    </div>

                    <div className="my-5 h-px w-full bg-white/10 sm:my-6" />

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

      {/* 7. Talk to a person (Cargo Port BG + Stacked Call/Channel Buttons) */}
      <section
        className="py-10 sm:py-12"
        style={{ backgroundColor: THEME.bgPrimary }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <TiltCard maxTilt={2} className="group">
              <div
                className="relative overflow-hidden rounded-2xl border p-6 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.42)] sm:p-10 md:px-12 md:py-11"
                style={{
                  backgroundColor: THEME.bgDark,
                  borderColor: "rgba(94,234,212,0.22)",
                }}
              >
                <img
                  src={IMAGES.cta}
                  alt="Druto India global export port logistics"
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1220]/95 via-[#0B1220]/85 to-[#0B1220]/60" />

                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-20 blur-3xl"
                  style={{ backgroundColor: THEME.accent }}
                />

                <div className="relative z-10 flex w-full flex-col items-start justify-between gap-6 md:flex-row md:items-center md:gap-8">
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

                  <div className="pointer-events-auto relative z-20 w-full md:max-w-md">
                    <Link
                      to="/contact?tab=call"
                      className="flex w-full items-center justify-center gap-2.5 rounded-md bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100 active:scale-[0.99] sm:px-6"
                    >
                      <svg
                        className="h-4 w-4 shrink-0 text-slate-700"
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

                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-3">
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
