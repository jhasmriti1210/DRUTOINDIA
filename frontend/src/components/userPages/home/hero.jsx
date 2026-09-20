import { useState, useEffect, useRef } from "react";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { NavLink } from "react-router-dom";

import {
  FaArrowRight,
  FaGlobe,
  FaBoxOpen,
  FaLock,
  FaIndustry,
  FaClipboardCheck,
  FaMapMarkedAlt,
  FaBoxes,
  FaShip,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};
const heroImages = [
  "/img1.png",
  "/img2.png",
  "/img3.png",
  "/img4.png",
  "/img5.png",
  "/img6.png",
];
const heroStats = [
  {
    icon: <FaGlobe />,
    value: "For Global Enterprises",
    text: "Managed India Sourcing",
    link: "/overseas-buyers",
  },
  {
    icon: <FaBoxOpen />,
    value: "For Indian Manufacturer",
    text: "Export Management Solution",
    link: "/msme-buyers",
  },
];

const howItWorksSteps = [
  {
    number: "01",
    title: "Sourcing Enquiry",
    image: "/enquiry.png",
    hint: "Submit your product specifications, target volumes and compliance needs for rapid and custom OEM sourcing.",
  },
  {
    number: "02",
    title: "Factory Matching",
    image: "/factorymatching.png",
    hint: "We Secure Production capacity with verified indian manufacturers & enforce strict NDAs for your IP protection.",
  },
  {
    number: "03",
    title: "Atlas Tracking",
    image: "/atlastracking.png",
    hint: "Log into your secure dashboard to monitor live production milestones and manage financial escrow.",
  },
  {
    number: "04",
    title: "Quality Inspection",
    image: "/qualityinspection.png",
    hint: "Review stage-wise defect reports and approve final pre-shipment photo logs before container is sealed.",
  },
  {
    number: "05",
    title: "Global Delivery",
    image: "/globaldelivery.png",
    hint: "We execute indian exports (CHA), secure ocean or air freight and manage final port clearance.",
  },
];

const sourcingTypes = {
  direct: {
    title: "Direct Sourcing",
    desc: "Fast deployment from our established manufacturing network.",
    labels: [
      "Instant Capacity Allocation",
      "Accelerated Compliance",
      "Speed To Market",
    ],
    branches: [
      {
        title: "Textiles & Apparel",
        images: ["/how ithelp/1img.png"],
      },
      {
        title: "Handicraft & Decor",
        images: ["/how ithelp/2img.png"],
      },
      { title: "Engineering & Auto", images: ["/how ithelp/3img.png"] },
      {
        title: "Eco Packaging",
        images: ["/how ithelp/4img.png"],
      },
      { title: "Spices & Superfoods", images: ["/how ithelp/5img.png"] },
      { title: "Premium Leather", images: ["/how ithelp/7img.png"] },
      { title: "Jewellery", images: ["/how ithelp/6img.png"] },
      { title: "Beauty & Wellness", images: ["/how ithelp/8img.png"] },
    ],
  },
  custom: {
    title: "Custom Sourcing",
    desc: "Bespoke manufacturing with total IP protection.",
    branches: [
      {
        title: "Factory Auditing & Matching",
        images: ["/audit.png"],
      },

      {
        title: "IP & Mold Protection",
        images: ["/ip.png"],
      },
      {
        title: "First Article Inspection",
        images: ["/article.png"],
      },
    ],
  },
};

const drutoDifference = [
  {
    icon: <FaLock />,
    title: "IRONCLAD IP Protection",
    desc: "Strict NDAs protecting custom Drawings and OEM specifications.",
  },
  {
    icon: <FaIndustry />,
    title: "Tier-1 factory network.",
    desc: "Direct access to verified, export-ready indian manufacturing facilities.",
  },
  {
    icon: <FaClipboardCheck />,
    title: "Boots-on-the-ground QC",
    desc: "Physical factory audits guranteeing consistent quality across every batch.",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Total Traceability",
    desc: "Monitor live production and shipment via ATLAS Console.",
    highlighted: true,
  },

  {
    icon: <FaBoxes />,
    title: "Standard & Custom Sourcing",
    desc: "One managed pipeline for standard goods and customs manufacturing.",
  },
  {
    icon: <FaShip />,
    title: "Fully Managed Export Execution",
    desc: "We handle customs, port logistics and global ocean freight.",
  },
];

const painPoints = [
  "Juggling multiple agents, brokers, and factories with no single point of contact",
  "Chasing suppliers for updates with zero visibility into production",
  "Surprise costs at customs, freight, and compliance stages",
  "No one to inspect quality before the shipment leaves the factory",
  "Sharing your designs with strangers, with no IP protection in writing",
  "Owning every risk yourself if something goes wrong mid-shipment",
];

const drutoSolutions = [
  "One team, one point of contact, from enquiry to delivery",
  "Live tracking through every stage — made, QC, sea, customs, dock",
  "One clear landed price agreed upfront, no hidden costs later",
  "On-ground quality inspection before every shipment is sealed",
  "NDA-protected IP and process, end to end",
  "Druto owns the order and the risk — you just receive the goods",
];

const clientLogos = [
  { name: "Government of India", src: "/logos/gov-india.png" },
  { name: "Bharat Electronics", src: "/logos/bharat-electronics.png" },
  { name: "Sanvijay", src: "/logos/sanvijay.png" },
  { name: "SRM", src: "/logos/srm.png" },
  { name: "Svivel", src: "/logos/svivel.png" },
  { name: "TiHAN IIT Hyderabad", src: "/logos/tihan.png" },
];

/* ------------------------------------------------------------------ */
/* THE DRUTO EXECUTION ADVANTAGE — redesigned section                  */
/* ------------------------------------------------------------------ */

const FACE_W = 200;
const FACE_H = 250;

// "100 → 10,00,000" drawn as a scale rule that extends once on scroll.
// Any stat without an arrow renders as plain text.
function ScaleStat({ stat, reduce }) {
  const parts = stat.split("→").map((s) => s.trim());

  if (parts.length !== 2) {
    return (
      <p className="mt-5 font-['Playfair_Display'] text-2xl font-bold text-[#5EEAD4]">
        {stat}
      </p>
    );
  }

  const [from, to] = parts;
  const figure =
    "font-['Playfair_Display'] text-2xl font-bold leading-none text-[#5EEAD4] md:text-3xl";

  return (
    <div role="img" aria-label={stat} className="mt-5 flex items-center gap-4">
      <span className={figure}>{from}</span>
      <span className="relative h-px w-full max-w-[200px] bg-[#5EEAD4]/25">
        <motion.span
          className="absolute inset-0 origin-left bg-[#5EEAD4]"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="absolute -right-px top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-[#5EEAD4]"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.3, delay: 1.2 }}
        />
      </span>
      <span className={figure}>{to}</span>
    </div>
  );
}

function DrutoAdvantage({ items = [] }) {
  const reduce = useReducedMotion();
  const n = items.length;
  const start = Math.max(
    0,
    items.findIndex((i) => i.highlighted),
  );
  const angle = n ? 360 / n : 0;

  // step is unbounded so the drum always turns the short way round
  const [step, setStep] = useState(start);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { once: true, amount: 0.4 });

  const rotY = useMotionValue(-start * angle + 140); // starts turned away, spins in
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 20 });
  const sy = useSpring(my, { stiffness: 110, damping: 20 });
  const tiltY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const tiltX = useTransform(sy, [-0.5, 0.5], [8, 22]);

  // Turn the drum whenever the selected face changes
  useEffect(() => {
    if (!inView || !n) return;
    const controls = animate(
      rotY,
      -step * angle,
      reduce ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 15 },
    );
    return () => controls.stop();
  }, [step, inView, angle, n, reduce, rotY]);

  // Slow auto-cycle, paused while the visitor hovers or focuses anything here
  useEffect(() => {
    if (reduce || paused || !inView || !n) return;
    const id = setInterval(() => setStep((s) => s + 1), 3800);
    return () => clearInterval(id);
  }, [reduce, paused, inView, n]);

  if (!n) return null;

  const active = ((step % n) + n) % n;

  const select = (i) =>
    setStep((s) => {
      const a = ((s % n) + n) % n;
      let d = i - a;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return s + d;
    });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // Prism geometry
  const apothem = FACE_W / (2 * Math.tan(Math.PI / n));
  const radius = FACE_W / (2 * Math.sin(Math.PI / n));
  const hex = Array.from({ length: n }, (_, k) => {
    const phi = ((k + 0.5) * angle * Math.PI) / 180;
    return `${(50 + 50 * Math.sin(phi)).toFixed(2)}% ${(
      50 +
      50 * Math.cos(phi)
    ).toFixed(2)}%`;
  }).join(",");
  const capBase = {
    width: radius * 2,
    height: radius * 2,
    left: -radius,
    top: -radius,
    clipPath: `polygon(${hex})`,
  };

  return (
    <section className="relative overflow-hidden bg-[#0F172A] py-24">
      <div className="relative mx-auto max-w-7xl px-6">
        <div
          className="grid gap-14 lg:grid-cols-12 lg:gap-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* LEFT: heading + 3D drum */}
          <div className="lg:col-span-5">
            <h2 className="font-['Playfair_Display'] text-4xl font-black leading-tight text-white md:text-5xl">
              The Druto Execution Advantage
            </h2>
            <p className="mt-4 font-['Inter'] text-lg text-white/60">
              Why Global Enterprises trust us as their dedicated procurement
              office.
            </p>

            {n >= 3 && (
              <div
                ref={stageRef}
                aria-hidden="true"
                onPointerMove={onMove}
                onPointerLeave={onLeave}
                className="relative mt-12 h-[380px]"
              >
                {/* soft glow behind the drum */}
                <div className="pointer-events-none absolute left-1/2 top-[42%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0F766E]/20 blur-3xl" />

                <div className="absolute inset-0 origin-center scale-[0.78] sm:scale-100">
                  <div
                    className="absolute inset-0"
                    style={{ perspective: 1200 }}
                  >
                    {/* floor plate */}
                    <div
                      className="absolute h-[440px] w-[440px] rounded-full border border-[#5EEAD4]/25 bg-[#0F766E]/15"
                      style={{
                        left: "calc(50% - 220px)",
                        top: 80,
                        transform: "rotateX(74deg)",
                      }}
                    />
                    <div
                      className="absolute h-[300px] w-[300px] rounded-full border border-white/10"
                      style={{
                        left: "calc(50% - 150px)",
                        top: 150,
                        transform: "rotateX(74deg)",
                      }}
                    />
                    {/* contact shadow */}
                    <div
                      className="absolute h-10 w-[260px] rounded-full bg-black/50 blur-xl"
                      style={{ left: "calc(50% - 130px)", top: 282 }}
                    />

                    {/* tilt (follows the pointer) */}
                    <motion.div
                      className="absolute left-1/2 top-[44%] h-0 w-0"
                      style={{
                        ...(reduce
                          ? { rotateX: 14 }
                          : { rotateX: tiltX, rotateY: tiltY }),
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* drum (turns to the selected face) */}
                      <motion.div
                        className="absolute h-0 w-0"
                        style={{ rotateY: rotY, transformStyle: "preserve-3d" }}
                      >
                        {items.map((item, i) => (
                          <div
                            key={item.title}
                            className="absolute flex flex-col items-center justify-center gap-4 rounded-[20px] border border-white/20 px-5 text-center"
                            style={{
                              width: FACE_W,
                              height: FACE_H,
                              left: -FACE_W / 2,
                              top: -FACE_H / 2,
                              transform: `rotateY(${i * angle}deg) translateZ(${apothem}px)`,
                              backfaceVisibility: "hidden",
                              WebkitBackfaceVisibility: "hidden",
                              background:
                                "linear-gradient(160deg, #1E3A5F 0%, #0F172A 100%)",
                            }}
                          >
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#5EEAD4]/40 bg-white/5 text-3xl text-[#5EEAD4]">
                              {item.icon}
                            </div>
                            <p className="font-['Inter'] text-base font-bold leading-snug text-white">
                              {item.title}
                            </p>
                          </div>
                        ))}

                        {/* top cap: rim + inset */}
                        <div
                          className="absolute bg-[#1E3A5F]"
                          style={{
                            ...capBase,
                            transform: `translateY(${-FACE_H / 2}px) rotateX(90deg)`,
                          }}
                        />
                        <div
                          className="absolute bg-[#0F172A]"
                          style={{
                            ...capBase,
                            transform: `translateY(${-FACE_H / 2 - 1}px) rotateX(90deg) scale(0.88)`,
                          }}
                        />
                        {/* bottom cap */}
                        <div
                          className="absolute bg-[#0F172A]"
                          style={{
                            ...capBase,
                            transform: `translateY(${FACE_H / 2}px) rotateX(90deg)`,
                          }}
                        />
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: every point, always visible. Hover or focus turns the drum. */}
          <ul role="list" className="lg:col-span-7">
            {items.map((item, i) => {
              const isActive = i === active;
              return (
                <li
                  key={item.title}
                  tabIndex={0}
                  onMouseEnter={() => select(i)}
                  onFocus={() => select(i)}
                  className={`relative border-t border-white/10 py-7 pl-8 pr-3 outline-none transition-colors duration-500 last:border-b focus-visible:ring-2 focus-visible:ring-[#5EEAD4]/60 ${
                    isActive ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-full w-[2px] bg-[#5EEAD4] transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <div className="flex items-start gap-5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-lg transition-colors duration-500 ${
                        isActive
                          ? "border-[#5EEAD4] text-[#5EEAD4]"
                          : "border-white/20 text-white/70"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h3
                        className={`font-['Playfair_Display'] text-xl font-bold transition-colors duration-500 md:text-2xl ${
                          isActive ? "text-white" : "text-white/75"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-2 max-w-xl font-['Inter'] text-sm leading-relaxed transition-colors duration-500 md:text-base ${
                          isActive ? "text-white/70" : "text-white/50"
                        }`}
                      >
                        {item.desc}
                      </p>
                      {item.stat && (
                        <ScaleStat stat={item.stat} reduce={reduce} />
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

const comparisonColumns = [
  "DRUTO INDIA",
  "Traditional Sourcing Agents",
  "B2B Marketplaces (IndiaMart)",
  "Contacting Factories Directly",
];

// values: "yes" | "varies" | "no", in the same order as comparisonColumns
const comparisonRows = [
  {
    capability: "Dedicated single point of contact",
    values: ["yes", "varies", "no", "no"],
  },
  {
    capability: "Pre-vetted Tier-1 factory network",
    values: ["yes", "varies", "no", "no"],
  },
  {
    capability: "Boots-on-the-ground quality control",
    values: ["yes", "varies", "no", "no"],
  },
  {
    capability: "Real-time tracking via AI Console (Atlas)",
    values: ["yes", "no", "no", "no"],
  },
  {
    capability: "Strict IP Protection & NDAs enforced",
    values: ["yes", "no", "no", "no"],
  },
  {
    capability: "Export customs (CHA) & compliance handled",
    values: ["yes", "no", "no", "no"],
  },
  {
    capability: "Secure milestone/LC payment escrow",
    values: ["yes", "no", "no", "no"],
  },
  {
    capability: "Single landed price (no hidden freight costs)",
    values: ["yes", "no", "no", "no"],
  },
];

// ✓ / Varies / ✕ marker used in the table
function CompareMark({ value, onDark = false }) {
  if (value === "yes") {
    return (
      <span
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
          onDark
            ? "bg-[#5EEAD4]/15 text-[#5EEAD4]"
            : "bg-[#0F766E]/10 text-[#0F766E]"
        }`}
      >
        <span aria-hidden="true">✓</span>
        <span className="sr-only">Yes</span>
      </span>
    );
  }
  if (value === "varies") {
    return (
      <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-2.5 py-0.5 font-['Inter'] text-[11px] font-semibold text-[#1F2937]/60">
        Varies
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#DC2626]/10 text-xs font-bold text-[#DC2626]">
      <span aria-hidden="true">✕</span>
      <span className="sr-only">No</span>
    </span>
  );
}
const rowStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const rowFade = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

const Home = () => {
  const [activeHero, setActiveHero] = useState(0);
  const [activeSourcing, setActiveSourcing] = useState("direct");

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHero((prev) => (prev + 1) % heroImages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-[#FAF7F2] text-[#1F2937] overflow-hidden font-['Inter']">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Carousel (unchanged) */}
        <div className="absolute inset-0">
          {heroImages.map((img, index) => (
            <motion.div
              key={index}
              initial={false}
              animate={{
                opacity: activeHero === index ? 1 : 0,
                scale: activeHero === index ? 1.05 : 1,
              }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
        </div>

        {/* Dark Navy Overlay */}
        <div className="absolute inset-0 bg-[#0F172A]/85"></div>

        {/* Subtle Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        ></div>

        {/* Decorative corner plus marks */}
        <span className="absolute top-10 left-10 text-white/30 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute top-10 right-10 text-white/30 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute bottom-10 left-10 text-white/30 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute bottom-10 right-10 text-white/30 text-xl font-thin select-none">
          +
        </span>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-32">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* LEFT: Headline */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="text-left"
            >
              <motion.h1
                variants={fadeUp}
                transition={{ duration: 0.9 }}
                className="font-['Inter'] text-3xl md:text-4xl lg:text-5xl font-black leading-[1.05] text-white"
              >
                A Single Sourcing Partner
                <br />
                from Indian
                <br />
                <span className="text-white/80">
                  Factory Floor to your Global destination.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="font-serif text-lg text-white/70 mt-8 max-w-md leading-8"
              >
                Your end-to-end partner for Indian Manufacturing,
                boots-on-the-ground for quality control and global logistics
                through one trusted execution partner.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="max-w-2xl w-full ml-auto rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="/shipingimg.png"
                alt="Shipment tracking: Tiruppur, India to Los Angeles, USA"
                className="w-full h-auto"
              />
            </motion.div>
          </div>
          {/* Hero stat cards */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20 max-w-7xl mx-auto "
          >
            {heroStats.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <NavLink
                  to={item.link}
                  className="group block bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3 shadow-xl hover:bg-white/15 hover:border-[#5EEAD4]/40 transition-all duration-300"
                >
                  <div className="text-[#5EEAD4] text-lg mb-1.5 flex justify-center transition-transform duration-300 group-hover:scale-110">
                    {item.icon}
                  </div>

                  <h3 className="text-base font-black text-white text-center">
                    {item.value}
                  </h3>

                  <p className="text-white/75 mt-0.5 text-xs text-center">
                    {item.text}
                  </p>

                  <div className="mt-2 flex items-center justify-center gap-1.5 text-[#5EEAD4] font-semibold text-[11px] group-hover:gap-2.5 transition-all duration-300">
                    Learn More
                    <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </NavLink>
              </motion.div>
            ))}
          </motion.div>

          {/* Carousel Dots */}
          <div className="absolute -bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveHero(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeHero === index
                    ? "w-8 bg-[#5EEAD4]"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE PARTNER FOR */}
      <section className="bg-[#FAF7F2] font-['Inter'] overflow-hidden relative">
        <div className="grid lg:grid-cols-2 min-h-[700px]">
          {/* LEFT: Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="relative flex flex-col justify-center gap-14 px-6 lg:px-16 py-16"
          >
            {/* Eyebrow */}
            <motion.p
              variants={fadeLeft}
              className="font-['Playfair_Display'] uppercase tracking-[5px] text-[#0F766E] font-bold text-sm"
            >
              What We Partner For
            </motion.p>

            {/* Paragraph 1 — pairs with top image */}
            <motion.div
              variants={fadeLeft}
              transition={{ duration: 0.8 }}
              className="relative pl-6 border-l-2 border-[#0F766E]/30"
            >
              <p className="font-['Playfair_Display'] text-2xl md:text-3xl lg:text-[2.2rem] font-black leading-[1.3] text-[#0F172A]">
                We partner with global enterprises to{" "}
                <span className="text-[#0F766E]">source and procure</span>{" "}
                manufactured products from India.
              </p>
            </motion.div>

            {/* Paragraph 2 — pairs with bottom image */}
            <motion.div
              variants={fadeLeft}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative pl-6 border-l-2 border-[#E7DFD2]"
            >
              <p className="font-['Inter'] text-base md:text-lg leading-relaxed text-[#1F2937]/70">
                Druto India acts as your dedicated{" "}
                <span className="font-bold text-[#0F172A]">
                  boots-on-the-ground sourcing office
                </span>
                , running end-to-end export management for Indian manufacturers
                on your behalf.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT: Full-bleed Split Images */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col"
          >
            {/* Top image */}
            <div className="relative flex-1 overflow-hidden">
              <img
                src="/AIDASHBOARD.png"
                alt="AI-powered console"
                className="relative inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0F172A]/10"></div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-2 bg-[#0F172A]/85 backdrop-blur-md text-white font-['Inter'] font-bold text-base px-5 py-2.5 rounded-lg whitespace-nowrap">
                  AI-powered Dashboard
                </span>
              </div>
            </div>

            {/* Bottom image */}
            <div className="relative flex-1 overflow-hidden">
              <img
                src="/ontheground.png"
                alt="On-ground operations"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0F172A]/10"></div>
              <div className="absolute top-6 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-2 bg-[#0F172A]/85 backdrop-blur-md text-white font-['Inter'] font-bold text-base px-5 py-2.5 rounded-lg whitespace-nowrap">
                  Boots-On-ground Operations
                </span>
              </div>
            </div>

            {/* Center "+" divider button — sits at the seam, centered */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-xl">
                <span className="text-2xl text-[#0F172A] font-light">+</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-12 bg-[#0F172A] overflow-hidden">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        ></div>

        {/* Decorative corner plus marks */}
        <span className="absolute top-10 left-10 text-[#0F172A]/20 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute top-10 right-10 text-[#0F172A]/20 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute bottom-10 left-10 text-[#0F172A]/20 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute bottom-10 right-10 text-[#0F172A]/20 text-xl font-thin select-none">
          +
        </span>

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Heading */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="text-center mb-24"
          >
            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-4xl md:text-5xl font-black text-white"
            >
              How It Works
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-['Inter'] text-lg text-white mt-4"
            >
              A single point of contact for your india procurement.
            </motion.p>
          </motion.div>

          {/* Steps */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-20 gap-x-6"
          >
            {/* Connector line */}
            <div className="hidden md:block absolute top-[75px] left-[8%] right-[8%] h-[1px] border-t border-dashed border-white/20"></div>

            {howItWorksSteps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col items-center text-center"
              >
                {/* 3D Icon */}
                <div className="relative z-10 w-48 h-42 flex items-center justify-center mb-3">
                  <div className="absolute bottom-2 w-20 h-5 bg-[#0F172A]/15 rounded-full blur-md"></div>
                  <img
                    src={step.image}
                    alt={step.title}
                    className="relative w-36 h-36 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Number */}
                <p className="font-['Inter'] text-xs tracking-[3px] text-white/80 font-semibold mb-2">
                  {step.number}
                </p>

                {/* Label */}
                <h3 className="font-['Inter'] text-lg font-bold text-white">
                  {step.title}
                </h3>

                {/* Hover reveal line */}
                <div className="overflow-hidden max-h-0 group-hover:max-h-24 transition-all duration-300 ease-out">
                  <p className="font-['Inter'] text-xs text-white/80 mt-3 leading-relaxed max-w-[180px] mx-auto">
                    {step.hint}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How we help */}
      <section className="relative py-10 bg-[#FAF7F2] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6">
          {/* Heading */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="text-center mb-10"
          >
            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-4xl md:text-5xl font-black text-[#0F172A]"
            >
              How we help
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-['Inter'] text-lg text-[#1F2937]/60 mt-4 max-w-2xl mx-auto"
            >
              Whether you need ready to source products or custom manufacturing,
              every order run through one managed pipeline.
            </motion.p>
          </motion.div>

          {/* Toggle Boxes */}
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            {Object.entries(sourcingTypes).map(([key, type]) => {
              const isActive = activeSourcing === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveSourcing(key)}
                  className={`text-left rounded-2xl p-8 transition-all duration-300 border ${
                    isActive
                      ? "bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] border-transparent shadow-xl"
                      : "bg-white border-[#E2E8F0] hover:border-[#0F766E]/30"
                  }`}
                >
                  <h3
                    className={`font-['Inter'] text-2xl font-black mb-3 ${
                      isActive ? "text-white" : "text-[#0F172A]"
                    }`}
                  >
                    {type.title}
                  </h3>
                  <p
                    className={`font-['Inter'] text-sm leading-relaxed ${
                      isActive ? "text-white/70" : "text-[#1F2937]/60"
                    }`}
                  >
                    {type.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Pointer diamond */}
          <div className="relative h-4 mb-6">
            <motion.div
              animate={{
                left: activeSourcing === "direct" ? "25%" : "75%",
              }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute top-0 -translate-x-1/2 w-3 h-3 bg-[#0F172A] rotate-45"
            ></motion.div>
          </div>

          {/* Content Area — label row + 4 / 4 image grid */}
          <motion.div
            key={activeSourcing}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {(() => {
              const { labels, branches } = sourcingTypes[activeSourcing];
              const row1 = branches.slice(0, 4);
              const row2 = branches.slice(4, 8);

              const renderRow = (items, rowIndex) => (
                <div
                  className={`grid gap-8 ${
                    items.length === 4
                      ? "grid-cols-2 md:grid-cols-4"
                      : items.length === 3
                        ? "md:grid-cols-3"
                        : items.length === 2
                          ? "grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto"
                          : "md:grid-cols-1"
                  }`}
                >
                  {items.map((branch, bi) => (
                    <motion.div
                      key={branch.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: (rowIndex * 4 + bi) * 0.08,
                      }}
                      className="flex flex-col items-center text-center"
                    >
                      <h4 className="font-['Inter'] text-base font-bold text-[#0F172A] mb-4">
                        {branch.title}
                      </h4>
                      <div className="w-32 md:w-74 mx-auto aspect-square rounded-xl overflow-hidden border border-[#E2E8F0] shadow-sm">
                        <img
                          src={branch.images[0]}
                          alt={branch.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              );

              return (
                <div className="flex flex-col gap-14">
                  {/* Standalone 3-label row with vertical dividers */}
                  {labels && labels.length === 3 && (
                    <div className="relative grid md:grid-cols-3 gap-8 pb-8 border-b border-[#0F172A]/10">
                      <div className="hidden md:block absolute top-0 bottom-8 left-1/3 w-px bg-[#0F172A]/15"></div>
                      <div className="hidden md:block absolute top-0 bottom-8 left-2/3 w-px bg-[#0F172A]/15"></div>

                      {labels.map((label, bi) => (
                        <motion.div
                          key={`label-${label}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: bi * 0.08 }}
                          className="text-center"
                        >
                          <h4 className="font-['Inter'] text-lg font-bold text-[#0F172A]">
                            {label}
                          </h4>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {row1.length > 0 && renderRow(row1, 0)}
                  {row2.length > 0 && renderRow(row2, 1)}
                </div>
              );
            })()}
          </motion.div>
        </div>
      </section>

      {/* THE DRUTO DIFFERENCE */}
      <DrutoAdvantage items={drutoDifference} />

      {/* WHY DRUTO INDIA — comparison table */}
      <section className="relative py-16 bg-[#FAF7F2] overflow-hidden">
        {/* Decorative blur accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0F766E]/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-72 bg-[#0F172A]/5 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="relative max-w-4xl mx-auto px-6">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="font-['Playfair_Display'] uppercase tracking-[5px] text-[#0F766E] font-bold text-xs mb-3">
              How We Compare
            </p>
            <h2 className="font-['Playfair_Display'] text-2xl md:text-4xl font-black text-[#0F172A] leading-tight max-w-2xl mx-auto">
              Sourcing from India, without the friction of going it alone.
            </h2>
          </motion.div>

          {/* Comparison table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="overflow-x-auto rounded-2xl bg-white shadow-[0_20px_50px_rgba(15,23,42,0.1)]"
          >
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">
                How Druto India compares with other ways to source from India
              </caption>

              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[34%] border-b border-[#E2E8F0] px-5 py-4 font-['Inter'] text-[10px] font-bold uppercase tracking-[2px] text-[#1F2937]/40"
                  >
                    Capability
                  </th>
                  {comparisonColumns.map((col, ci) => (
                    <th
                      key={col}
                      scope="col"
                      className={`px-3 py-4 text-center font-['Inter'] text-xs leading-snug ${
                        ci === 0
                          ? "bg-[#0F172A] font-black tracking-wide text-white"
                          : "border-b border-[#E2E8F0] font-bold text-[#0F172A]/70"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>

              <motion.tbody
                variants={rowStagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
              >
                {comparisonRows.map((row, ri) => {
                  const last = ri === comparisonRows.length - 1;
                  return (
                    <motion.tr
                      key={row.capability}
                      variants={rowFade}
                      className="group"
                    >
                      <th
                        scope="row"
                        className={`px-5 py-3 font-['Inter'] text-[13px] font-semibold leading-snug text-[#0F172A] transition-colors duration-200 group-hover:bg-[#FAF7F2] ${
                          last ? "" : "border-b border-[#E2E8F0]"
                        }`}
                      >
                        {row.capability}
                      </th>
                      {row.values.map((v, vi) => (
                        <td
                          key={vi}
                          className={`px-3 py-3 text-center transition-colors duration-200 ${
                            vi === 0
                              ? `bg-[#0F172A] ${last ? "" : "border-b border-white/10"}`
                              : `group-hover:bg-[#FAF7F2] ${
                                  last ? "" : "border-b border-[#E2E8F0]"
                                }`
                          }`}
                        >
                          <CompareMark value={v} onDark={vi === 0} />
                        </td>
                      ))}
                    </motion.tr>
                  );
                })}
              </motion.tbody>
            </table>
          </motion.div>

          {/* CTA line */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-['Inter'] text-center text-sm text-[#1F2937]/60 mt-8 max-w-xl mx-auto"
          >
            Whether you're an Indian manufacturer exporting for the first time,
            or an overseas buyer sourcing from India — Druto is the single team
            that owns the outcome.
          </motion.p>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="font-['Inter'] text-2xl md:text-3xl font-bold text-[#0F172A] leading-snug mb-8"
          >
            "Druto India quoted a landed price in days, managed the build, and
            inspected every batch. We got India's cost base without learning the
            market, and the friction was simply not there."
          </motion.blockquote>

          {/* Reviewer */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-3 mb-12"
          >
            <img
              src="/testimonials/johan-w-swarte.jpg"
              alt="Johan W Swarte"
              className="w-11 h-11 rounded-full object-cover"
            />
            <div className="text-left">
              <p className="font-['Inter'] text-sm font-bold text-[#0F172A]">
                Johan W Swarte
              </p>
              <p className="font-['Inter'] text-xs text-[#1F2937]/50">
                Non Destructive Testing Engineer · Bilfinger SE
              </p>
            </div>
          </motion.div>

          {/* Review badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            {/* Google Reviews */}
            <div className="flex items-center gap-3 border border-[#E2E8F0] rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-full border border-[#E2E8F0] flex items-center justify-center font-bold text-sm text-[#4285F4]">
                G
              </div>
              <div className="text-left">
                <p className="font-['Inter'] text-[10px] tracking-[1px] text-[#1F2937]/50 font-semibold">
                  GOOGLE REVIEWS
                </p>
                <div className="flex items-center gap-1">
                  <span className="text-[#F59E0B] text-xs">★★★★★</span>
                </div>
              </div>
              <span className="font-['Inter'] text-xl font-black text-[#0F172A]">
                4.9
              </span>
            </div>

            {/* Trustpilot */}
            <div className="flex items-center gap-3 border border-[#E2E8F0] rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#0F766E]">
                ★
              </div>
              <div className="text-left">
                <p className="font-['Inter'] text-[10px] tracking-[1px] text-[#1F2937]/50 font-semibold">
                  TRUSTPILOT
                </p>
                <div className="flex items-center gap-1">
                  <span className="text-[#0F766E] text-xs">★★★★★</span>
                </div>
              </div>
              <span className="font-['Inter'] text-xl font-black text-[#0F172A]">
                4.8
              </span>
            </div>
          </motion.div>

          {/* Client logo strip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="border border-[#E2E8F0] rounded-xl overflow-hidden"
          >
            <div className="grid grid-cols-3 md:grid-cols-6">
              {clientLogos.map((logo, i) => (
                <div
                  key={logo.name}
                  className={`flex items-center justify-center py-6 px-4 ${
                    i !== clientLogos.length - 1 ? "md:border-r" : ""
                  } border-b md:border-b-0 border-[#E2E8F0]`}
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="h-8 md:h-9 w-auto object-contain grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;
