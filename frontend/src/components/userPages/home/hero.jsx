import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { NavLink } from "react-router-dom";

import {
  FaArrowRight,
  FaGlobe,
  FaBoxOpen,
  FaShieldAlt,
  FaSearch,
  FaMedal,
  FaChartLine,
  FaProjectDiagram,
  FaRupeeSign,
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
    icon: <FaShieldAlt />,
    title: "NDA Protected IP & Process",
    desc: "Your drawings and specs stay confidential, end to end.",
  },
  {
    icon: <FaRupeeSign />,
    title: "Tier-1 factory network",
    desc: "Direct access to verified, export-ready Indian manufacturing facilities.",
  },
  {
    icon: <FaMedal />,
    title: "Boots-on-the-ground QC",
    desc: "Physical factory audits guaranteeing consistent quality across every batch.",
  },
  {
    icon: <FaSearch />,
    title: "Total Traceability",
    desc: "Monitor live production and shipment via ATLAS Console.",
    highlighted: true,
  },

  {
    icon: <FaChartLine />,
    title: "Standard & Custom Sourcing",
    desc: "One managed pipeline for standard goods and customs manufacturing.",
    stat: "100 → 10,00,000",
  },
  {
    icon: <FaProjectDiagram />,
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

// Thin globe wireframe. Draws itself once when the panel scrolls into view.
function Meridians({ reduce }) {
  const draw = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 1.8, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const line = {
    fill: "none",
    stroke: "rgba(255,255,255,0.16)",
    strokeWidth: 1,
    vectorEffect: "non-scaling-stroke",
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className="pointer-events-none absolute -bottom-32 -right-32 h-[460px] w-[460px] md:h-[560px] md:w-[560px]"
    >
      <motion.circle cx="200" cy="200" r="190" {...line} {...draw(0)} />
      <motion.ellipse
        cx="200"
        cy="200"
        rx="95"
        ry="190"
        {...line}
        {...draw(0.15)}
      />
      <motion.ellipse
        cx="200"
        cy="200"
        rx="150"
        ry="190"
        {...line}
        {...draw(0.3)}
      />
      <motion.ellipse
        cx="200"
        cy="200"
        rx="190"
        ry="70"
        {...line}
        {...draw(0.45)}
      />
      <motion.ellipse
        cx="200"
        cy="200"
        rx="190"
        ry="130"
        {...line}
        {...draw(0.6)}
      />
      <motion.line
        x1="10"
        y1="200"
        x2="390"
        y2="200"
        {...line}
        {...draw(0.75)}
      />
      <motion.line
        x1="200"
        y1="10"
        x2="200"
        y2="390"
        {...line}
        {...draw(0.75)}
      />
    </svg>
  );
}

function DrutoAdvantage({ items = [] }) {
  const reduce = useReducedMotion();
  const start = Math.max(
    0,
    items.findIndex((i) => i.highlighted),
  );
  const [active, setActive] = useState(start);
  const tabs = useRef([]);

  if (!items.length) return null;
  const current = items[active];

  const onKeyDown = (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" ? 1 : -1;
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const fade = reduce ? { duration: 0 } : { duration: 0.35, ease: "easeOut" };

  return (
    <section className="bg-[#F4F6F5] py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Left: heading + selector */}
        <div className="lg:col-span-5">
          <h2 className="font-['Cormorant_Garamond'] text-5xl font-medium leading-[1.05] tracking-tight text-[#12233F] md:text-6xl">
            The Druto Execution Advantage
          </h2>
          <p className="mt-6 max-w-md font-['Inter'] text-lg leading-relaxed text-[#12233F]/65">
            Why Global Enterprises trust us as their dedicated procurement
            office.
          </p>

          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Druto advantages"
            onKeyDown={onKeyDown}
            className="relative mt-12 border-l border-[#12233F]/15"
          >
            {items.map((item, i) => {
              const selected = i === active;
              return (
                <button
                  key={item.title}
                  ref={(el) => (tabs.current[i] = el)}
                  role="tab"
                  id={`druto-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="druto-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="group relative flex w-full items-center gap-4 rounded-r-lg py-4 pl-7 pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F5]"
                >
                  {selected && (
                    <motion.span
                      layoutId="druto-rail"
                      className="absolute -left-px top-0 h-full w-[2px] bg-[#0F766E]"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 34 }
                      }
                    />
                  )}
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg transition-colors duration-300 ${
                      selected
                        ? "border-[#0F766E] text-[#0F766E]"
                        : "border-[#12233F]/15 text-[#12233F]/40 group-hover:text-[#12233F]/70"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span
                    className={`font-['Cormorant_Garamond'] text-2xl font-semibold leading-tight transition-colors duration-300 md:text-[28px] ${
                      selected
                        ? "text-[#12233F]"
                        : "text-[#12233F]/45 group-hover:text-[#12233F]/75"
                    }`}
                  >
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: detail panel */}
        <div
          role="tabpanel"
          id="druto-panel"
          aria-labelledby={`druto-tab-${active}`}
          className="relative flex min-h-[400px] overflow-hidden rounded-[28px] bg-[#12233F] p-8 shadow-[0_30px_80px_-30px_rgba(18,35,63,0.45)] md:min-h-[480px] md:p-12 lg:col-span-7"
        >
          <Meridians reduce={reduce} />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={fade}
              className="relative z-10 flex w-full flex-col justify-between"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 text-2xl text-white">
                  {current.icon}
                </div>
                <h3 className="mt-8 font-['Cormorant_Garamond'] text-3xl font-semibold leading-tight text-white md:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-4 max-w-md font-['Inter'] text-base leading-relaxed text-white/70">
                  {current.desc}
                </p>
              </div>

              {current.stat && (
                <div className="mt-10 max-w-md border-t border-[#D8BC85]/40 pt-5">
                  <p className="font-['Cormorant_Garamond'] text-2xl font-medium italic leading-snug text-[#D8BC85] md:text-3xl">
                    {current.stat}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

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

      {/* WHY DRUTO INDIA */}
      <section className="relative py-24 bg-[#FAF7F2] overflow-hidden">
        {/* Decorative blur accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0F766E]/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-72 bg-[#0F172A]/5 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl font-black text-[#0F172A] leading-tight max-w-3xl mx-auto">
              Sourcing from India, without the friction of going it alone.
            </h2>
            <p className="font-['Playfair_Display'] uppercase tracking-[5px] text-[#0F766E] font-bold text-sm mb-4">
              Before vs. After
            </p>
          </motion.div>

          {/* Split panel */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-0 rounded-[32px] overflow-hidden shadow-[0_30px_80px_rgba(15,23,42,0.1)]">
            {/* LEFT: Going it alone */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-9 md:p-12"
            >
              <p className="font-['Inter'] uppercase tracking-[3px] text-[#1F2937]/40 font-bold text-xs mb-6">
                Sourcing On Your Own
              </p>
              <div className="space-y-5">
                {painPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-[#DC2626] font-bold text-lg leading-none mt-0.5">
                      ✕
                    </span>
                    <p className="font-['Inter'] text-sm text-[#1F2937]/70 leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: With Druto India */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#0F172A] p-9 md:p-12 relative"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#0F766E]/20 rounded-full blur-[100px] pointer-events-none"></div>
              <p className="font-['Inter'] uppercase tracking-[3px] text-[#5EEAD4] font-bold text-xs mb-6 relative">
                With Druto India
              </p>
              <div className="space-y-5 relative">
                {drutoSolutions.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-[#5EEAD4] font-bold text-base leading-none mt-0.5">
                      ✓
                    </span>
                    <p className="font-['Inter'] text-sm text-white/80 leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* CTA line */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-['Inter'] text-center text-[#1F2937]/60 mt-10 max-w-2xl mx-auto"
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
