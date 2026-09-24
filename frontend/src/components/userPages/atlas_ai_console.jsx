import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaArrowLeft, FaRocket } from "react-icons/fa";
import { Link } from "react-router-dom";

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

const AtlasComingSoon = () => {
  return (
    <main className="relative min-h-screen bg-[#0F172A] text-white font-['Inter'] overflow-hidden flex items-center">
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
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#0F766E]/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Decorative corner plus marks */}
      <span className="absolute top-10 left-10 text-white/30 text-xl font-thin select-none">+</span>
      <span className="absolute top-10 right-10 text-white/30 text-xl font-thin select-none">+</span>
      <span className="absolute bottom-10 left-10 text-white/30 text-xl font-thin select-none">+</span>
      <span className="absolute bottom-10 right-10 text-white/30 text-xl font-thin select-none">+</span>

      <div className="relative max-w-3xl mx-auto px-6 text-center py-24">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Icon badge */}
          <motion.div
            variants={fadeUp}
            className="w-20 h-20 mx-auto rounded-2xl bg-[#0F766E]/10 border border-[#5EEAD4]/30 flex items-center justify-center text-[#5EEAD4] text-3xl mb-8"
          >
            <FaRocket />
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            className="font-['Playfair_Display'] uppercase tracking-[5px] text-[#5EEAD4] font-bold text-sm mb-4"
          >
            Coming Soon
          </motion.p>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-['Playfair_Display'] text-4xl md:text-6xl font-black leading-tight"
          >
            The Atlas AI Console
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="text-white/70 text-lg mt-7 leading-8 max-w-xl mx-auto"
          >
            Live production tracking, quality inspection logs, and shipment
            visibility — all in one dashboard. We're putting the finishing
            touches on Atlas and will launch it soon.
          </motion.p>

          {/* Contact options */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          >
            <a
              href="mailto:info@drutoindia.com"
              className="group flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 hover:border-[#5EEAD4]/40 rounded-full px-6 py-3.5 transition-all duration-300"
            >
              <FaEnvelope className="text-[#5EEAD4] group-hover:scale-110 transition-transform duration-300" />
              <span className="font-semibold text-sm">info@drutoindia.com</span>
            </a>

            <a
              href="tel:+919220475166"
              className="group flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 hover:border-[#5EEAD4]/40 rounded-full px-6 py-3.5 transition-all duration-300"
            >
              <FaPhoneAlt className="text-[#5EEAD4] group-hover:scale-110 transition-transform duration-300" />
              <span className="font-semibold text-sm">+91 9220475166</span>
            </a>
          </motion.div>

          {/* Back to home */}
          <motion.div variants={fadeUp} className="mt-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/60 hover:text-[#5EEAD4] transition text-sm font-medium"
            >
              <FaArrowLeft className="text-xs" />
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
};

export default AtlasComingSoon;