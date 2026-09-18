import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

import {
  FaArrowRight,
  FaGlobe,
  FaShip,
  FaBoxOpen,
  FaFileInvoice,
  FaHandshake,
  FaIndustry,
  FaUsers,
  FaCheckCircle,
  FaClipboardCheck,
  FaTruck,
  FaShieldAlt,
  FaWarehouse,
  FaFileAlt,
  FaCog,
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
    value: "MSME",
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
    icon: <FaFileAlt />,
    bg: "bg-white border border-[#E2E8F0]",
    color: "text-[#0F766E]",
    hint: "Submit your product specification , target volume and compliance need.",
  },
  {
    number: "02",
    title: "Factory Matching",
    icon: <FaFileInvoice />,
    bg: "bg-white border border-[#E2E8F0]",
    color: "text-[#DC2626]",
    hint: "Secure Production capacity with verified indian manufacturer & get quotation.",
  },
  {
    number: "03",
    title: "Atlas Tracking",
    icon: <FaCog />,
    bg: "bg-white border border-[#E2E8F0]",
    color: "text-[#64748B]",
    hint: "Monitor your live production milestones through dashboard.",
  },
  {
    number: "04",
    title: "Quality Inspection",
    icon: <FaClipboardCheck />,
    bg: "bg-[#0F172A]",
    color: "text-[#5EEAD4]",
    hint: "Review pre shipment inspection logs before container sealed.",
  },
  {
    number: "05",
    title: "Global Delivery",
    icon: <FaBoxOpen />,
    bg: "bg-white border border-[#E2E8F0]",
    color: "text-[#B45309]",
    hint: "We handle ocean freight export customer and final port clearance.",
  },
];

const services = [
  {
    icon: <FaUsers />,
    title: "Export Management",
    desc: "We work as an export management company for Indian businesses, manufacturers, and individual traders.",
  },
  {
    icon: <FaFileInvoice />,
    title: "Documentation Support",
    desc: "We support export documentation, compliance files, invoices, packing lists, shipping bills, and certificates.",
  },
  {
    icon: <FaShip />,
    title: "India Sourcing",
    desc: "Druto India acts as a dedicated boots-on-the-ground sourcing office for overseas buyers.",
  },
  {
    icon: <FaTruck />,
    title: "Shipment Execution",
    desc: "We coordinate logistics, freight, shipment movement, and delivery through a clear operating process.",
  },
];

const helpCards = [
  {
    id: "msme",
    icon: <FaIndustry />,
    title: "For Indian MSMEs",
    subtitle: "Start selling internationally",
    desc: "We guide Indian manufacturers, MSMEs, individual traders, and product brands with export documentation, logistics coordination, and shipment execution.",
    button: "View MSME Process",
    link: "/msme-buyers",
    points: [
      "Manufacturers",
      "Individual traders",
      "Small businesses",
      "Indian product brands",
    ],
  },
  {
    id: "buyer",
    icon: <FaHandshake />,
    title: "For Overseas Buyers",
    subtitle: "Source from India with one partner",
    desc: "We help overseas buyers source products from India through a dedicated local sourcing office handling supplier coordination, documentation, and shipment updates.",
    button: "View Buyer Process",
    link: "/overseas-buyers",
    points: ["Importers", "Distributors", "Retail buyers", "Sourcing teams"],
  },
];

const processFlows = {
  msme: {
    title: "Process for Indian MSMEs",
    desc: "A clear export support workflow for Indian manufacturers, MSMEs, and individual traders.",
    steps: [
      {
        icon: <FaIndustry />,
        title: "Business Assessment",
        desc: "We understand your product, capacity, packaging, readiness, and target export goals.",
      },
      {
        icon: <FaClipboardCheck />,
        title: "Export Readiness",
        desc: "We guide you through documentation, compliance needs, and export preparation.",
      },
      {
        icon: <FaFileInvoice />,
        title: "Documentation",
        desc: "We coordinate invoices, packing lists, certificates, shipping bills, and required files.",
      },
      {
        icon: <FaShip />,
        title: "Logistics Coordination",
        desc: "We support freight planning, port coordination, customs assistance, and shipment movement.",
      },
      {
        icon: <FaWarehouse />,
        title: "Buyer Delivery",
        desc: "We coordinate updates until the shipment reaches the buyer or destination warehouse.",
      },
    ],
  },

  buyer: {
    title: "Process for Overseas Buyers",
    desc: "A dedicated India sourcing workflow for overseas buyers, importers, distributors, and sourcing teams.",
    steps: [
      {
        icon: <FaUsers />,
        title: "Requirement Collection",
        desc: "We understand your product category, quantity, quality expectations, and delivery needs.",
      },
      {
        icon: <FaIndustry />,
        title: "Supplier Coordination",
        desc: "We work locally with Indian manufacturers, suppliers, traders, and product brands.",
      },
      {
        icon: <FaBoxOpen />,
        title: "Product & Packaging Check",
        desc: "We support product details, packaging requirements, specifications, and buyer-side expectations.",
      },
      {
        icon: <FaFileInvoice />,
        title: "Documentation Support",
        desc: "We coordinate export documents, supplier paperwork, compliance details, and shipment files.",
      },
      {
        icon: <FaShip />,
        title: "Shipment Updates",
        desc: "We act as your India-side sourcing office and coordinate shipment execution updates.",
      },
    ],
  },
};

const whyChoose = [
  "Single execution partner for Indian exporters and overseas buyers",
  "Support for first-time exporters and MSMEs",
  "Export documentation and compliance coordination",
  "Factory-to-warehouse shipment operating model",
  "Real logistics, packaging, and supply-chain execution",
  "Clear communication through email, phone, and WhatsApp",
];

const trustSignals = [
  {
    title: "Clear Company Overview",
    desc: "Show who the company is, what it exports, and where it operates.",
  },
  {
    title: "Product Catalogue Ready",
    desc: "Product photos, specifications, packaging details, and compliance information.",
  },
  {
    title: "Export Market Support",
    desc: "Help businesses understand target countries, buyer expectations, and shipment routes.",
  },
  {
    title: "Buyer Inquiry System",
    desc: "Inquiry form, email, phone, and WhatsApp support for faster communication.",
  },
];

const Home = () => {
  const [activeProcess, setActiveProcess] = useState("msme");

  const [activeHero, setActiveHero] = useState(0);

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
                A Single Partner
                <br />
                from India,
                <br />
                <span className="text-white/40">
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

              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <NavLink
                  to="/contact"
                  className="font-['Inter'] group bg-white hover:bg-[#0F766E] hover:text-white text-[#0F172A] px-7 py-3.5 rounded-lg font-semibold transition"
                >
                  Request a quote
                </NavLink>
                <NavLink
                  to="/how-it-works"
                  className="font-['Inter'] group border border-white/30 hover:border-white text-white px-7 py-3.5 rounded-lg font-semibold transition flex items-center gap-2"
                >
                  See how it works
                </NavLink>
              </motion.div>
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
                Surat <FaArrowRight className="text-white/40 text-lg" /> Hamburg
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
      <section className="bg-white overflow-hidden">
        <div className="grid lg:grid-cols-2 min-h-[780px]">
          {/* LEFT: Text */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="flex items-center px-8 md:px-16 py-20"
          >
            <p className="font-['Inter'] text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.35] text-[#0F172A]">
              We partner with global enterprises to{" "}
              <span className="font-bold">Source/Procure </span>
              manufactured product from India.
            </p>
          </motion.div>

          {/* RIGHT: Split Images */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative grid grid-rows-2 h-full min-h-[500px] lg:min-h-0"
          >
            {/* Top image */}
            <div className="relative overflow-hidden">
              <img
                src="/img-ai-console.jpg"
                alt="AI-powered console"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0F172A]/10"></div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <span className="inline-block bg-[#0F172A]/80 backdrop-blur-md text-white font-['Inter'] font-bold text-lg px-6 py-3 rounded-lg whitespace-nowrap">
                  AI-powered Dashboard
                </span>
              </div>
            </div>

            {/* Bottom image */}
            <div className="relative overflow-hidden">
              <img
                src="/img-on-ground-ops.jpg"
                alt="On-ground operations"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0F172A]/10"></div>
            </div>

            {/* Center "+" divider button + label stacked below it */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl">
                <span className="text-2xl text-[#0F172A] font-light">+</span>
              </div>
              <span className="inline-block bg-[#0F172A]/80 backdrop-blur-md text-white font-['Inter'] font-bold text-lg px-6 py-3 rounded-lg whitespace-nowrap">
                Boots On-ground Operations
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-24 bg-[#F8FAFC] overflow-hidden">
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
                {/* Icon */}
                <div className="relative z-10 w-24 h-24 flex items-center justify-center mb-6">
                  <div className="absolute bottom-0 w-16 h-3 bg-[#0F172A]/10 rounded-full blur-sm"></div>
                  <div
                    className={`relative w-16 h-16 rounded-xl flex items-center justify-center text-3xl shadow-md transition-transform duration-300 group-hover:scale-110 ${step.bg}`}
                  >
                    <span className={step.color}>{step.icon}</span>
                  </div>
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

      {/* WHAT WE DO */}
      <section className="py-10 bg-[#FAF7F2] relative">
        <div className="absolute left-0 top-20 w-72 h-72 bg-[#0F766E]/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="max-w-4xl mx-auto text-center mb-14"
          >
            <motion.p
              variants={fadeUp}
              className="font-['Playfair_Display'] uppercase tracking-[5px] text-[#0F766E] font-bold mb-4"
            >
              What We Do
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-3xl md:text-5xl font-black text-[#0F172A] leading-tight"
            >
              Export management for Indian businesses and India sourcing for
              overseas buyers.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-['Inter'] text-[#1F2937]/75 text-lg mt-6 leading-8"
            >
              We support manufacturers and individual traders with
              documentation, logistics coordination, and shipment execution
              through a clear operating process. Druto India acts as your
              dedicated boots-on-the-ground sourcing office for foreign buyers.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{
                  y: -10,
                  boxShadow: "0 30px 80px rgba(15, 23, 42, 0.12)",
                }}
                className="group bg-[#F5F0E6] border border-[#E7DFD2] rounded-3xl p-7 shadow-sm"
              >
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  className="w-16 h-16 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center text-3xl mb-6"
                >
                  {item.icon}
                </motion.div>

                <h3 className="font-['Playfair_Display'] text-2xl font-black text-[#0F172A] mb-4">
                  {item.title}
                </h3>

                <p className="font-['Inter'] text-[#1F2937]/75 leading-7">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHO WE HELP */}
      <section className="py-10 bg-[#F5F0E6]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-14"
          >
            <motion.p
              variants={fadeUp}
              className="font-['Playfair_Display'] uppercase tracking-[5px] text-[#0F766E] font-bold mb-4"
            >
              Who We Help
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-4xl md:text-6xl font-black text-[#0F172A] leading-tight"
            >
              Built for Indian MSMEs and overseas buyers.
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {helpCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial="hidden"
                whileInView="show"
                variants={index === 0 ? fadeLeft : fadeRight}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -10 }}
                className="bg-[#FAF7F2] border border-[#E7DFD2] rounded-3xl p-8 shadow-sm"
              >
                <div className="w-20 h-20 rounded-3xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center text-4xl mb-7">
                  {card.icon}
                </div>

                <p className="font-['Inter'] uppercase tracking-[4px] text-[#0F766E] font-bold mb-3">
                  {card.subtitle}
                </p>

                <h3 className="font-['Playfair_Display'] text-3xl md:text-4xl font-black text-[#0F172A] mb-5">
                  {card.title}
                </h3>

                <p className="font-['Inter'] text-[#1F2937]/75 leading-8 mb-7">
                  {card.desc}
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {card.points.map((point, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 text-[#1F2937] font-semibold"
                    >
                      <FaCheckCircle className="text-[#0F766E]" />
                      {point}
                    </motion.div>
                  ))}
                </div>

                <NavLink
                  to={card.link}
                  className="group inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold bg-[#0F172A] text-white hover:bg-[#0F766E] transition"
                >
                  {card.button}
                  <FaArrowRight className="group-hover:translate-x-1 transition" />
                </NavLink>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-10 bg-[#0F172A] text-white relative">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#0F766E]/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center relative">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.p
              variants={fadeUp}
              className="font-['Playfair_Display'] uppercase tracking-[5px] text-[#5EEAD4] font-bold mb-4"
            >
              Why Choose Us
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-4xl md:text-6xl font-black leading-tight"
            >
              One execution partner for export growth.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-['Inter'] text-white/75 text-lg mt-6 leading-8"
            >
              Our model reduces confusion for first-time exporters and gives
              overseas buyers a dependable India sourcing and shipment execution
              partner.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {whyChoose.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ x: 8, backgroundColor: "rgba(255,255,255,0.14)" }}
                className="bg-white/10 border border-white/10 rounded-2xl p-5 flex gap-3 backdrop-blur-md"
              >
                <FaCheckCircle className="text-[#5EEAD4] mt-1 shrink-0" />
                <p className="text-white/85 font-medium">{item}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRUST SIGNALS */}
      <section className="py-10 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-14"
          >
            <motion.p
              variants={fadeUp}
              className="font-['Playfair_Display'] uppercase tracking-[5px] text-[#0F766E] font-bold mb-4"
            >
              Trust Signals
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-4xl md:text-6xl font-black text-[#0F172A] leading-tight"
            >
              Build credibility with clear export information.
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {trustSignals.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{
                  y: -10,
                  boxShadow: "0 30px 80px rgba(15, 23, 42, 0.12)",
                }}
                className="bg-[#F5F0E6] border border-[#E7DFD2] rounded-3xl p-7 shadow-sm"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center mb-6">
                  <FaShieldAlt />
                </div>

                <h3 className="font-['Playfair_Display'] text-xl font-black text-[#0F172A] mb-3">
                  {item.title}
                </h3>

                <p className="font-['Inter'] text-[#1F2937]/70 leading-7">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;
