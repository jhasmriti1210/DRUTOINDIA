import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const quickLinks = [
  { name: "Enterprise Sourcing Enquiry", path: "/contact?tab=buyer" },
  { name: "Custom OEM Manufacturing", path: "/contact?tab=buyer" },
  { name: "The Atlas AI Console", path: "/aiconsole" },
];

const serviceLinks = [
  { name: "Export Management Service", path: "/msme-buyers" },
  { name: "Export Readiness Audit", path: "/overseas-buyers" },
];

const productLinks = [
  { name: "Textiles & Apparel", path: "/products/textiles" },
  {
    name: "Ayush & Personal Care",
    path: "/products/ayush-beauty-personal-care",
  },
  { name: "Engineering Goods", path: "/products/engineering-goods-auto-parts" },
  {
    name: "Handicrafts & Home Décor",
    path: "/products/handicrafts-home-decor",
  },
  {
    name: "Leather & Light Engineering",
    path: "/products/leather-light-engineering",
  },
  { name: "Jewellery", path: "/products/jewellery" },
  { name: "Spices & Wellness", path: "/products/spices-superfoods-wellness" },
  { name: "Sustainable Packaging", path: "/products/sustainable-packaging" },
];

const socialLinks = [
  {
    icon: <FaInstagram />,
    path: "https://www.instagram.com/drutoindia",
    className:
      "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white",
  },
  {
    icon: <FaLinkedinIn />,
    path: "https://www.linkedin.com/company/drutoindia",
    className: "bg-gradient-to-br from-[#0A66C2] to-[#004182] text-white",
  },
  {
    icon: <FaXTwitter />,
    path: "https://twitter.com/drutoindia",
    className: "bg-black text-white hover:opacity-90",
  },
  {
    icon: <FaEnvelope />,
    path: "mailto:info@drutoindia.com",
    className: "bg-[#0F766E] text-white hover:opacity-90",
  },
];

const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="relative bg-[#0F172A] text-white font-['Inter'] overflow-hidden">
      <div className="absolute -top-20 left-0 w-72 h-72 bg-[#0F766E]/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#FAF7F2]/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 py-10 relative">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-8"
        >
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <Link
              to="/"
              className="inline-block"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <motion.img
                whileHover={{ scale: 1.04 }}
                src="/drutotext.jpeg"
                alt="DRUTO INDIA Logo"
                className="h-10 w-auto object-contain mb-4 bg-[#FAF7F2] rounded-lg p-1.5"
              />
            </Link>

            <p className="font-['Playfair_Display'] text-sm text-white/70 leading-6 mb-4">
              DRUTO is bridging Indian manufacturing with global enterprise
              procurement through secure, AI led tech enable execution.
            </p>

            <div className="flex gap-2">
              {socialLinks.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 ${item.className}`}
                >
                  <span className="text-sm">{item.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="font-['Playfair_Display'] text-lg font-black mb-4">
              Buyer
            </h3>

            <ul className="space-y-2 text-sm text-white/70">
              {quickLinks.map((item) => (
                <motion.li key={item.name} whileHover={{ x: 4 }}>
                  <Link
                    to={item.path}
                    className="hover:text-[#5EEAD4] transition inline-flex items-center gap-2"
                  >
                    <FaArrowRight className="text-[10px] text-[#0F766E]" />
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="font-['Playfair_Display'] text-lg font-black mb-4">
              Seller
            </h3>

            <ul className="space-y-2 text-sm text-white/70">
              {serviceLinks.map((item) => (
                <motion.li key={item.name} whileHover={{ x: 4 }}>
                  <Link
                    to={item.path}
                    className="hover:text-[#5EEAD4] transition inline-flex items-center gap-2"
                  >
                    <FaArrowRight className="text-[10px] text-[#0F766E]" />
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="font-['Playfair_Display'] text-lg font-black mb-4">
              Industries
            </h3>

            <ul className="space-y-2 text-sm text-white/70">
              {productLinks.map((item) => (
                <motion.li key={item.name} whileHover={{ x: 4 }}>
                  <Link
                    to={item.path}
                    className="hover:text-[#5EEAD4] transition inline-flex items-center gap-2"
                  >
                    <FaArrowRight className="text-[10px] text-[#0F766E]" />
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Company Column */}
          <motion.div variants={fadeUp}>
            <h3 className="font-['Playfair_Display'] text-lg font-black mb-4">
              Company
            </h3>

            {/* Address */}
            <div className="mb-4">
              <div className="flex gap-2">
                <span className="text-[#5EEAD4] mt-1 shrink-0 text-sm">
                  <FaMapMarkerAlt />
                </span>
                <p className="text-sm text-white/70 leading-relaxed">
                  Innov8 Okhla 211, Okhla Industrial Estate Phase 3, New Delhi -
                  110020
                </p>
              </div>
            </div>

            {/* Careers — heading link */}
            <div className="mb-3">
              <motion.div whileHover={{ x: 4 }}>
                <Link
                  to="/contact?tab=buyer"
                  className="font-['Playfair_Display'] text-base font-bold text-white hover:text-[#5EEAD4] transition inline-flex items-center gap-2"
                >
                  Careers
                  <FaArrowRight className="text-[10px] text-[#0F766E]" />
                </Link>
              </motion.div>
            </div>

            {/* Contact Abhishek — heading link */}
            <div>
              <motion.div whileHover={{ x: 4 }}>
                <Link
                  to="/contact-abhishek"
                  className="font-['Playfair_Display'] text-base font-bold text-white hover:text-[#5EEAD4] transition inline-flex items-center gap-2"
                >
                  Contact Abhishek
                  <FaArrowRight className="text-[10px] text-[#0F766E]" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-white/50 text-xs">
            Copyright © {currentYear} DRUTO. All rights reserved.
          </p>
          <p className="text-white/50 text-xs">
            DRUTO is brand of DRUTO INDIA PVT LTD. CIN: U62020DL2026PTC465572
          </p>

          <div className="flex gap-4 text-white/50 text-xs">
            <motion.div whileHover={{ y: -2 }}>
              <Link
                to="/terms-and-conditions"
                className="hover:text-[#5EEAD4] transition-colors"
              >
                Term
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }}>
              <Link
                to="/privacy-policy"
                className="hover:text-[#5EEAD4] transition-colors"
              >
                Privacy
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2 }}>
              <Link
                to="/security-policy"
                className="hover:text-[#5EEAD4] transition-colors"
              >
                Security
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }}>
              <Link
                to="/compliance-policy"
                className="hover:text-[#5EEAD4] transition-colors"
              >
                Compliance
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
