import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

import {
  FaArrowRight,
  FaGlobe,
  FaBoxOpen,
  FaFileInvoice,
  FaClipboardCheck,
  FaFileAlt,
  FaCog,
  FaShieldAlt,
  FaSearch,
  FaMedal,
  FaChartLine,
  FaProjectDiagram,
  FaRupeeSign,
  FaCheck,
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
    value: "Manufacturer",
    text: "Exporter Support",
    link: "/msme-buyers",
  },

  {
    icon: <FaBoxOpen />,
    value: "India",
    text: "Sourcing Partner",
    link: "/overseas-buyers",
  },
];

const howItWorksSteps = [
  {
    number: "01",
    title: "Sourcing Enquiry",
    image: "/enquiry.png",
    hint: "Submit your product specification, target volume and compliance need.",
  },
  {
    number: "02",
    title: "Factory Matching",
    image: "factorymatching.png",
    hint: "Secure Production capacity with verified indian manufacturer & get quotation.",
  },
  {
    number: "03",
    title: "Atlas Tracking",
    image: "/icons/atlas-tracking-3d.png",
    hint: "Monitor your live production milestones through dashboard.",
  },
  {
    number: "04",
    title: "Quality Inspection",
    image: "qualityinspection.png",
    hint: "Review pre shipment inspection logs before container sealed.",
  },
  {
    number: "05",
    title: "Global Delivery",
    image: "globaldelivery.png",
    hint: "We handle ocean freight export customer and final port clearance.",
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
      { title: "Leather & Engineering", images: ["/how ithelp/7img.png"] },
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
        images: ["/sourcing/custom/auditing.jpg"],
      },
      {
        title: "IP Protection & NDAs",
        images: ["/sourcing/custom/ip-nda.jpg"],
      },
      {
        title: "Prototype & Mold Protection",
        images: ["/sourcing/custom/prototype.jpg"],
      },
      {
        title: "First Article Inspection",
        images: ["/sourcing/custom/inspection.jpg"],
      },
      {
        title: "Final QC & Packaging",
        images: ["/sourcing/custom/final-qc.jpg"],
      },
      { title: "CNC Machining", images: ["/sourcing/custom/cnc.jpg"] },
      { title: "Sheet Metal", images: ["/sourcing/custom/sheet-metal.jpg"] },
      { title: "Assemblies", images: ["/sourcing/custom/assemblies.jpg"] },
    ],
  },
};

const industries = [
  { title: "Aerospace", image: "/industries/aerospace.jpg" },
  { title: "Defence", image: "/industries/defence.jpg" },
  { title: "Energy", image: "/industries/energy.jpg" },
];

const certifications = [
  "ISO 9001",
  "CE Marking",
  "AS9100",
  "REACH",
  "RoHS",
  "ISO 14001",
];

const drutoDifference = [
  {
    icon: <FaShieldAlt />,
    title: "NDA Protected IP & Process",
    desc: "Your drawings and specs stay confidential, end to end.",
  },
  {
    icon: <FaSearch />,
    title: "Traceable End to End",
    desc: "Every order tracked from quote to delivery.",
    highlighted: true,
  },
  {
    icon: <FaMedal />,
    title: "Consistent Quality Across Batches",
    desc: "Same spec, same result, every production run.",
  },
  {
    icon: <FaChartLine />,
    title: "Built for Scale",
    desc: "From pilot runs to high volume.",
    stat: "100 → 10,00,000",
  },
  {
    icon: <FaProjectDiagram />,
    title: "Fully Managed End to End",
    desc: "One team owns sourcing, QC, and logistics.",
  },
  {
    icon: <FaRupeeSign />,
    title: "India Economical Advantage",
    desc: "Lower landed cost without cutting corners.",
  },
];

// status: "full" | "partial" | "none"
const comparisonRows = [
  {
    capability: "Single point of contact & accountability",
    druto: "full",
    agents: "partial",
    marketplaces: "none",
    direct: "none",
    platforms: "full",
  },
  {
    capability: "Pre-vetted, qualified suppliers",
    druto: "full",
    agents: "partial",
    marketplaces: "partial",
    direct: "none",
    platforms: "full",
  },
  {
    capability: "On-the-ground quality control in India",
    druto: "full",
    agents: "partial",
    marketplaces: "partial",
    direct: "none",
    platforms: "partial",
  },
  {
    capability: "One clear landed price, no hidden costs",
    druto: "full",
    agents: "none",
    marketplaces: "none",
    direct: "none",
    platforms: "partial",
  },
  {
    capability: "Off-the-shelf catalog and custom builds",
    druto: "full",
    agents: "partial",
    marketplaces: "partial",
    direct: "partial",
    platforms: "none",
  },
  {
    capability: "Custom, built-to-spec manufacturing",
    druto: "full",
    agents: "partial",
    marketplaces: "partial",
    direct: "full",
    platforms: "full",
  },
  {
    capability: "Instant self-serve online quote",
    druto: "partial",
    agents: "none",
    marketplaces: "partial",
    direct: "none",
    platforms: "full",
  },
  {
    capability: "Export, customs & compliance handled",
    druto: "full",
    agents: "partial",
    marketplaces: "partial",
    direct: "none",
    platforms: "partial",
  },
  {
    capability: "Owns the order and the risk (acts as principal)",
    druto: "full",
    agents: "none",
    marketplaces: "partial",
    direct: "none",
    platforms: "full",
  },
  {
    capability: "Breadth of supplier / catalog selection",
    druto: "partial",
    agents: "partial",
    marketplaces: "full",
    direct: "partial",
    platforms: "partial",
  },
];

const comparisonColumns = [
  { key: "agents", label: "Sourcing Agents" },
  { key: "marketplaces", label: "Marketplaces (IndiaMART, Alibaba)" },
  { key: "direct", label: "Contacting Suppliers Directly" },
  { key: "platforms", label: "Digital Manufacturing Platforms" },
];

const clientLogos = [
  { name: "Government of India", src: "/logos/gov-india.png" },
  { name: "Bharat Electronics", src: "/logos/bharat-electronics.png" },
  { name: "Sanvijay", src: "/logos/sanvijay.png" },
  { name: "SRM", src: "/logos/srm.png" },
  { name: "Svivel", src: "/logos/svivel.png" },
  { name: "TiHAN IIT Hyderabad", src: "/logos/tihan.png" },
];

const Home = () => {
  const [activeHero, setActiveHero] = useState(0);
  const [activeSourcing, setActiveSourcing] = useState("direct");
  const active = sourcingTypes[activeSourcing];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHero((prev) => (prev + 1) % heroImages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const StatusIcon = ({ status }) => {
    if (status === "full") {
      return (
        <div className="w-6 h-6 rounded-full bg-[#0F766E] flex items-center justify-center mx-auto">
          <FaCheck className="text-white text-xs" />
        </div>
      );
    }
    if (status === "partial") {
      return (
        <div className="w-6 h-6 rounded-full border-2 border-[#CBD5E1] flex items-center justify-center mx-auto">
          <span className="w-2.5 h-px bg-[#CBD5E1]"></span>
        </div>
      );
    }
    return <span className="text-[#CBD5E1] text-sm">—</span>;
  };

  return (
    <main className="bg-[#FAF7F2] text-[#1F2937] overflow-hidden font-['Inter']">
      {/* HERO */}
      <section className="relative min-h-screen font-['Inter'] flex items-center overflow-hidden">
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

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-44">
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
                A Single sourcing Partner
                <br />
                from Indian,
                <br />
                <span className="text-white/80">
                  Factory Floor to your Global destination.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="font-['Inter'] text-lg text-white/70 mt-8 max-w-md leading-8"
              >
                Your end-to-end partner for Indian Manufacturing, based
                on-ground for quality control and global logistics through one
                trusted execution partner.
              </motion.p>
            </motion.div>

            {/* RIGHT: Shipment Tracking Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="bg-[#111C33]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-7 shadow-2xl max-w-md w-full ml-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <p className="text-xs tracking-[2px] text-white/50 font-semibold">
                  PO-31562 · LOT 07
                </p>
                <span className="text-xs tracking-[2px] text-[#5EEAD4] font-bold">
                  IN TRANSIT
                </span>
              </div>

              <h3 className="text-white text-2xl font-black flex items-center gap-3">
                Tiruppur <FaArrowRight className="text-white/40 text-lg" /> New
                York
              </h3>
              <p className="text-white/50 text-sm mt-1">
                1,200 pcs · Textile rolls, cotton blend
              </p>

              {/* Progress line */}
              <div className="relative flex items-center justify-between mt-8 mb-2">
                <div className="absolute left-0 right-0 h-[2px] bg-white/15 top-1/2 -translate-y-1/2 z-0"></div>
                <div className="absolute left-0 w-[70%] h-[2px] bg-[#5EEAD4] top-1/2 -translate-y-1/2 z-0"></div>

                {["MADE", "QC", "SEA", "CUSTOMS", "DOCK"].map((step, i) => (
                  <div
                    key={step}
                    className="relative z-10 flex flex-col items-center"
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full border-2 ${
                        i < 3
                          ? "bg-[#5EEAD4] border-[#5EEAD4]"
                          : i === 3
                            ? "bg-[#5EEAD4] border-[#5EEAD4] ring-4 ring-[#5EEAD4]/25"
                            : "bg-[#0F172A] border-white/30"
                      }`}
                    ></div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-[10px] tracking-[1px] text-white/50 font-semibold mb-6">
                <span>MADE</span>
                <span>QC</span>
                <span>SEA</span>
                <span>CUSTOMS</span>
                <span>DOCK</span>
              </div>

              {/* ETA panel */}
              <div className="grid grid-cols-2 gap-4 bg-[#0B1425] rounded-xl p-5 mb-6">
                <div>
                  <p className="text-[10px] tracking-[1px] text-white/40 font-semibold mb-1">
                    ETA
                  </p>
                  <p className="text-white text-xl font-black">Sept 17</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[1px] text-white/40 font-semibold mb-1">
                    VS PROMISED
                  </p>
                  <p className="text-[#5EEAD4] text-xl font-black">-1 day</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <p className="text-xs text-white/50">4 of 6 lots delivered</p>
                <NavLink
                  to="/track"
                  className="text-xs font-semibold text-[#5EEAD4] flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Track order <FaArrowRight className="text-[10px]" />
                </NavLink>
              </div>
            </motion.div>
          </div>

          {/* Hero stat cards */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-5xl mx-auto -mb-24"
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
                  className="group block bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl hover:bg-white/15 hover:border-[#5EEAD4]/40 transition-all duration-300"
                >
                  <div className="text-[#5EEAD4] text-3xl mb-4 flex justify-center transition-transform duration-300 group-hover:scale-110">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-black text-white text-center">
                    {item.value}
                  </h3>

                  <p className="text-white/75 mt-2 text-center">{item.text}</p>

                  <div className="mt-5 flex items-center justify-center gap-2 text-[#5EEAD4] font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                    Learn More
                    <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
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
      <section className="bg-[#FAF7F2] font-['Inter'] overflow-hidden relative py-20 lg:py-0 mb-4">
        {/* Decorative blur accent */}
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-[#0F766E]/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-center px-6 lg:px-8 lg:min-h-[720px]">
          {/* LEFT: Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="relative flex flex-col justify-center gap-14"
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
              <p className="font-['Playfair_Display'] text-3xl md:text-4xl lg:text-[2.6rem] font-black leading-[1.3] text-[#0F172A]">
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
              <p className="font-['Inter'] text-lg md:text-xl leading-relaxed text-[#1F2937]/70">
                Druto India acts as your dedicated{" "}
                <span className="font-bold text-[#0F172A]">
                  boots-on-the-ground sourcing office
                </span>
                , running end-to-end export management for Indian manufacturers
                on your behalf.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT: Split Images */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col gap-6 max-w-lg mx-auto lg:mx-0 lg:ml-auto w-full mt-4"
          >
            {/* Top image */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-3xl shadow-[0_25px_60px_rgba(15,23,42,0.18)] aspect-[4/3]"
            >
              <img
                src="/AIDASHBOARD.png"
                alt="AI-powered console"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-5 left-5">
                <span className="inline-block bg-white/95 backdrop-blur-md text-[#0F172A] font-['Inter'] font-bold text-sm px-5 py-2.5 rounded-full shadow-lg">
                  AI-powered Dashboard
                </span>
              </div>
            </motion.div>

            {/* Center "+" divider button */}
            <div className="relative flex items-center justify-center -my-9 z-10">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-xl border border-[#E7DFD2]">
                <span className="text-xl text-[#0F766E] font-light">+</span>
              </div>
            </div>

            {/* Bottom image */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-3xl shadow-[0_25px_60px_rgba(15,23,42,0.18)] aspect-[4/3]"
            >
              <img
                src="/ontheground.png"
                alt="On-ground operations"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-5 left-5">
                <span className="inline-block bg-white/95 backdrop-blur-md text-[#0F172A] font-['Inter'] font-bold text-sm px-5 py-2.5 rounded-full shadow-lg">
                  Boots On-ground Operations
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-12 bg-[#F8FAFC] overflow-hidden">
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
              className="font-['Playfair_Display'] text-4xl md:text-5xl font-black text-[#0F172A]"
            >
              How It Works
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-['Inter'] text-lg text-[#1F2937]/60 mt-4"
            >
              A single point of contact from your first drawing to final
              delivery
            </motion.p>
          </motion.div>

          {/* Steps */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative grid grid-cols-2 md:grid-cols-5 gap-y-16 gap-x-6"
          >
            {/* Connector line */}
            <div className="hidden md:block absolute top-[52px] left-[10%] right-[10%] h-[1px] border-t border-dashed border-[#0F172A]/20"></div>

            {howItWorksSteps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col items-center text-center"
              >
                {/* 3D Icon */}
                <div className="relative z-10 w-24 h-24 flex items-center justify-center mb-6">
                  <div className="absolute bottom-0 w-16 h-3 bg-[#0F172A]/10 rounded-full blur-sm"></div>
                  <img
                    src={step.image}
                    alt={step.title}
                    className="relative w-20 h-20 object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-lg"
                  />
                </div>

                {/* Number */}
                <p className="font-['Inter'] text-xs tracking-[3px] text-[#1F2937]/40 font-semibold mb-2">
                  {step.number}
                </p>

                {/* Label */}
                <h3 className="font-['Inter'] text-lg font-bold text-[#0F172A]">
                  {step.title}
                </h3>

                {/* Hover reveal line */}
                <div className="overflow-hidden max-h-0 group-hover:max-h-12 transition-all duration-300 ease-out">
                  <p className="font-['Inter'] text-xs text-[#1F2937]/60 mt-3 leading-relaxed max-w-[160px]">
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
            className="text-center mb-16"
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
          <div className="relative h-4 mb-12">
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
                      <div className="w-32 md:w-36 mx-auto aspect-square rounded-xl overflow-hidden border border-[#E2E8F0] shadow-sm">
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

      {/* INDUSTRIES WE SERVE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="font-['Playfair_Display'] text-4xl md:text-5xl font-black text-[#0F172A] text-center mb-16"
          >
            Industries we serve
          </motion.h2>

          {/* Industry cards */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {industries.map((item, i) => (
              <motion.div key={item.title} variants={fadeUp}>
                <h3 className="font-['Inter'] text-lg font-bold text-[#0F172A] text-center mb-4">
                  {item.title}
                </h3>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E2E8F0] shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="font-['Inter'] text-lg text-[#1F2937]/60 text-center max-w-2xl mx-auto mb-10"
          >
            We only source parts manufactured to the standards your industry
            runs on.
          </motion.p>

          {/* Certifications row */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
          >
            {certifications.map((cert) => (
              <motion.span
                key={cert}
                variants={fadeUp}
                className="font-['Inter'] text-xl font-semibold text-[#64748B]"
              >
                {cert}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* THE DRUTO DIFFERENCE */}
      <section className="relative py-24 bg-[#0F172A] overflow-hidden">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        ></div>

        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#0F766E]/20 rounded-full blur-3xl pointer-events-none"></div>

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

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Heading */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="mb-16"
          >
            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-4xl md:text-5xl font-black text-white"
            >
              The Druto Difference
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-['Inter'] text-lg text-white/60 mt-4"
            >
              Why OEMs trust Druto India to run sourcing end to end.
            </motion.p>
          </motion.div>

          {/* Cards Grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid md:grid-cols-3 gap-4"
          >
            {drutoDifference.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className={`rounded-2xl p-7 transition-all duration-300 ${
                  item.highlighted
                    ? "bg-white/10 border border-white/30 shadow-xl"
                    : "bg-white/[0.03] border border-white/10 hover:bg-white/[0.06]"
                }`}
              >
                <div className="w-12 h-12 rounded-lg border border-white/20 flex items-center justify-center text-white text-xl mb-6">
                  {item.icon}
                </div>

                <h3 className="font-['Inter'] text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>

                <p className="font-['Inter'] text-sm text-white/50 leading-relaxed">
                  {item.desc}
                </p>

                {item.stat && (
                  <p className="font-['Inter'] text-sm text-white/50 mt-1">
                    {item.stat}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* DRUTO VS EVERY OTHER WAY */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="font-['Playfair_Display'] text-3xl md:text-4xl font-black text-[#0F172A] leading-tight mb-4"
          >
            Druto India against every other way
            <br />
            to source from India.
          </motion.h2>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center gap-6 mb-8"
          >
            <div className="flex items-center gap-2">
              <StatusIcon status="full" />
              <span className="font-['Inter'] text-xs tracking-[1px] text-[#1F2937]/50 font-semibold">
                FULLY HANDLED
              </span>
            </div>
            <div className="flex items-center gap-2">
              <StatusIcon status="partial" />
              <span className="font-['Inter'] text-xs tracking-[1px] text-[#1F2937]/50 font-semibold">
                PARTIAL OR VARIES
              </span>
            </div>
            <div className="flex items-center gap-2">
              <StatusIcon status="none" />
              <span className="font-['Inter'] text-xs tracking-[1px] text-[#1F2937]/50 font-semibold">
                ON YOU
              </span>
            </div>
          </motion.div>

          {/* Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0]">
                    <th className="text-left py-4 px-6 font-['Inter'] text-xs tracking-[1px] text-[#1F2937]/40 font-semibold">
                      CAPABILITY
                    </th>
                    <th className="py-4 px-4 bg-[#0F172A]">
                      <span className="font-['Inter'] text-xs tracking-[1px] text-white font-bold">
                        DRUTO INDIA
                      </span>
                    </th>
                    {comparisonColumns.map((col) => (
                      <th
                        key={col.key}
                        className="py-4 px-4 font-['Inter'] text-xs tracking-[1px] text-[#1F2937]/40 font-semibold text-center"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-[#E2E8F0] last:border-b-0 hover:bg-[#FAFBFC] transition-colors"
                    >
                      <td className="py-5 px-6 font-['Inter'] text-sm text-[#0F172A]">
                        {row.capability}
                      </td>
                      <td className="py-5 px-4 bg-[#0F172A]/[0.03] text-center">
                        <StatusIcon status={row.druto} />
                      </td>
                      {comparisonColumns.map((col) => (
                        <td key={col.key} className="py-5 px-4 text-center">
                          <StatusIcon status={row[col.key]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIAL + TRUST */}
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
