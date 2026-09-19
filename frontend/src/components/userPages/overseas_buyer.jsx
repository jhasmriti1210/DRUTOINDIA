import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  FaArrowRight,
  FaSearch,
  FaClipboardCheck,
  FaHandshake,
  FaClock,
  FaCheckCircle,
  FaChartLine,
  FaFileInvoice,
  FaShip,
  FaGlobeAsia,
  FaShieldAlt,
  FaIndustry,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const risks = [
  "Fragmented supplier market",
  "Communication gaps",
  "Inconsistent quality control",
  "Long-distance procurement risks",
  "Documentation complexity",
  "Logistical uncertainty",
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
    hint: "We secure production capacity with verified Indian manufacturers & enforce strict NDAs for your IP protection.",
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
    hint: "We execute Indian exports (CHA), secure ocean or air freight and manage final port clearance.",
  },
];

const sourcingSteps = [
  {
    icon: <FaGlobeAsia />,
    title: "Sourcing Inquiry",
    desc: "We understand your product requirement, quantity, standards, target price, and delivery expectations.",
  },
  {
    icon: <FaSearch />,
    title: "Supplier Scouting",
    desc: "We identify high-potential MSME manufacturers across India.",
  },
  {
    icon: <FaClipboardCheck />,
    title: "Due Diligence",
    desc: "We audit production capability, quality readiness, reliability, ethics, and business suitability.",
  },
  {
    icon: <FaHandshake />,
    title: "Secure Agreement",
    desc: "We help coordinate competitive pricing, communication, and favorable procurement terms.",
  },
  {
    icon: <FaClock />,
    title: "Production Monitoring",
    desc: "We track manufacturing progress, timelines, updates, and production-related issues.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Quality Control",
    desc: "We support multi-stage pre-production checks, in-process review, and final inspection coordination.",
  },
  {
    icon: <FaChartLine />,
    title: "Pipeline Visibility",
    desc: "We provide real-time updates, transparent status reporting, and sourcing visibility.",
  },
  {
    icon: <FaFileInvoice />,
    title: "Compliance & Logistics",
    desc: "We coordinate export documentation, customs clearance, logistics planning, and global shipping.",
  },
  {
    icon: <FaShip />,
    title: "Consignment Delivery",
    desc: "We support shipment movement until the consignment reaches the buyer's destination.",
  },
];

const OverseasBuyers = () => {
  return (
    <main className="bg-[#FAF7F2] text-[#1F2937] font-['Inter'] overflow-hidden">
      {/* HERO */}
      <section className="relative pt-36 pb-24 bg-[#0F172A] text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111D32] to-[#0F766E]/30" />

        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center mt-10">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p
              variants={fadeUp}
              className="uppercase tracking-[5px] text-[#5EEAD4] font-bold mb-5"
            >
              For Overseas Buyers
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-['Playfair_Display'] text-4xl md:text-6xl font-black leading-tight"
            >
              Your Dedicated Procurement Office in India
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-white/80 text-lg mt-7 leading-8 max-w-2xl"
            >
              India offers a vast and highly competitive manufacturing
              ecosystem. But navigating it from thousands of miles away comes
              with risks.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-5">
              <NavLink
                to="/contact"
                className="group bg-[#0F766E] hover:bg-white hover:text-[#0F172A] text-white px-8 py-4 rounded-full font-semibold transition flex items-center gap-3"
              >
                Start Sourcing
                <FaArrowRight className="group-hover:translate-x-1 transition" />
              </NavLink>

              <a
                href="#sourcing-process"
                className="border border-white/30 hover:bg-white hover:text-[#0F172A] text-white px-8 py-4 rounded-full font-semibold transition"
              >
                View Process
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-white/10 backdrop-blur-xl p-4">
              <img
                src="/buyerhero.jpeg"
                alt="Druto India end-to-end sourcing process"
                className="w-full h-[420px] object-cover rounded-3xl"
              />
            </div>

            <div className="absolute -bottom-8 left-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-xl">
              <p className="text-white/80 leading-7">
                Druto India becomes your eyes and ears on the ground, offering
                sourcing transparency from inquiry to consignment delivery.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.p
              variants={fadeUp}
              className="uppercase tracking-[5px] text-[#0F766E] font-bold mb-4"
            >
              The Challenge
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-4xl md:text-5xl font-black text-[#0F172A] leading-tight"
            >
              A profitable sourcing strategy should not become a logistical
              nightmare.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-[#1F2937]/75 text-lg mt-6 leading-8"
            >
              For overseas buyers, sourcing from India can be highly rewarding.
              However, without trusted local support, fragmented markets,
              communication delays, inconsistent quality checks, and procurement
              risks can slow down execution and reduce transparency.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {risks.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="bg-[#F5F0E6] border border-[#E7DFD2] rounded-2xl p-6"
              >
                <FaShieldAlt className="text-[#0F766E] text-2xl mb-4" />
                <p className="font-semibold text-[#0F172A]">{item}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* DRUTO ROLE */}
      <section className="py-8 bg-[#F5F0E6] overflow-hidden">
        <div className="max-w-7xl mx-auto px-2">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="uppercase tracking-[5px] text-[#0F766E] font-bold mb-4"
            >
              Our Role
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-['Playfair_Display'] text-2xl md:text-4xl font-black text-[#0F172A] leading-tight"
            >
              Your Trusted Procurement Partner in India
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden rounded-[32px] shadow-2xl">
                <img
                  src="/overseas_drutorole_img.png"
                  alt="Druto India Procurement Office"
                  className="w-full h-full object-cover"
                />

                <div className="absolute left-6 bottom-6 bg-white/95 backdrop-blur-md rounded-2xl px-6 py-5 shadow-xl">
                  <p className="text-[#0F766E] text-sm font-bold uppercase tracking-widest">
                    Local Presence
                  </p>

                  <h4 className="text-[#0F172A] text-lg font-bold mt-2">
                    Your Eyes & Ears in India
                  </h4>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <motion.h3
                variants={fadeUp}
                className="font-['Playfair_Display'] text-lg md:text-xl font-black text-[#0F172A] leading-tight"
              >
                Druto India acts as your dedicated procurement office in India.
              </motion.h3>

              <motion.p
                variants={fadeUp}
                className="mt-7 text-[#1F2937]/75 text-lg leading-8"
              >
                We simplify cross-border procurement by helping you leverage
                India's manufacturing strength with the security, transparency,
                and reliability of a trusted local partner.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-5 text-[#1F2937]/75 text-lg leading-8"
              >
                Working closely with Indian MSMEs every day, we identify
                manufacturers that meet global standards, can scale production,
                and offer competitive pricing.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="grid sm:grid-cols-2 gap-4 mt-10"
              >
                {[
                  "Dedicated Local Office",
                  "Verified MSME Network",
                  "Global Quality Standards",
                  "Competitive Pricing",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white rounded-2xl border border-[#E7DFD2] px-5 py-4 shadow-sm hover:shadow-md transition"
                  >
                    <div className="w-3 h-3 rounded-full bg-[#0F766E]" />
                    <span className="font-semibold text-[#0F172A]">{item}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-24 bg-[#0F172A] overflow-hidden">
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        ></div>

        <span className="absolute top-10 left-10 text-white/20 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute top-10 right-10 text-white/20 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute bottom-10 left-10 text-white/20 text-xl font-thin select-none">
          +
        </span>
        <span className="absolute bottom-10 right-10 text-white/20 text-xl font-thin select-none">
          +
        </span>

        <div className="relative max-w-7xl mx-auto px-6">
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
              What we do
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-['Inter'] text-lg text-white/70 mt-4"
            >
              A single point of contact from your first inquiry to final
              delivery.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-20 gap-x-6"
          >
            <div className="hidden md:block absolute top-[75px] left-[8%] right-[8%] h-[1px] border-t border-dashed border-white/20"></div>

            {howItWorksSteps.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-48 h-42 flex items-center justify-center mb-3">
                  <div className="absolute bottom-2 w-20 h-5 bg-[#0F172A]/15 rounded-full blur-md"></div>
                  <img
                    src={step.image}
                    alt={step.title}
                    className="relative w-36 h-36 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <p className="font-['Inter'] text-xs tracking-[3px] text-white/80 font-semibold mb-2">
                  {step.number}
                </p>

                <h3 className="font-['Inter'] text-lg font-bold text-white">
                  {step.title}
                </h3>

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

      {/* CTA */}
      <section className="py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#0F172A] rounded-[40px] md:rounded-[48px] px-8 md:px-16 py-16 md:py-20 text-center shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl font-black text-white leading-tight">
              Need a trusted procurement office in India?
            </h2>

            <p className="text-white/75 text-lg mt-6 max-w-3xl mx-auto leading-8">
              Share your sourcing requirement, target product, quantity, and
              delivery destination. Druto India will help you source with
              security, transparency, and local execution.
            </p>

            <NavLink
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 bg-[#0F766E] hover:bg-white hover:text-[#0F172A] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
            >
              Send Buyer Inquiry
              <FaArrowRight />
            </NavLink>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OverseasBuyers;
