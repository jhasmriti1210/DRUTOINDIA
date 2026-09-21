import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaArrowRight,
  FaFacebookF,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const contactInfo = [
  {
    icon: <FaPhoneAlt />,
    text: "+91 9220475166",
    link: "tel:+919220475166",
    clickable: true,
  },
  {
    icon: <FaEnvelope />,
    text: "info@drutoindia.com",
    link: "mailto:info@drutoindia.com",
    clickable: true,
  },
];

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
  { name: "Enterprise Sourcing Enquiry", path: "/" },
  { name: "Custom OEM Manufacturing", path: "/about" },
  { name: "The Atlas AI Console", path: "/blog" },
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
    icon: <FaFacebookF />,
    path: "https://www.facebook.com/share/195f5VEshx/",
    className: "bg-[#1877F2] text-white hover:opacity-90",
  },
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
      <div className="absolute -top-20 left-0 w-96 h-96 bg-[#0F766E]/20 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FAF7F2]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-12"
        >
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <Link to="/" className="inline-block">
              <motion.img
                whileHover={{ scale: 1.04 }}
                src="/logobg.png"
                alt="DRUTO INDIA Logo"
                className="h-16 w-auto object-contain mb-6 bg-[#FAF7F2] rounded-xl p-2"
              />
            </Link>

            <p className="font-['Playfair_Display'] text-white/70 leading-7 mb-6">
              DRUTO is bridging Indian manufacturing with global enterprise
              procurement through secure, AI led tech enable execution.
            </p>

            <div className="flex gap-1">
              {socialLinks.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 ${item.className}`}
                >
                  <span className="text-xl">{item.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="font-['Playfair_Display'] text-2xl font-black mb-6">
              Buyer
            </h3>

            <ul className="space-y-4 text-white/70">
              {quickLinks.map((item) => (
                <motion.li key={item.name} whileHover={{ x: 6 }}>
                  <Link
                    to={item.path}
                    className="hover:text-[#5EEAD4] transition inline-flex items-center gap-2"
                  >
                    <FaArrowRight className="text-xs text-[#0F766E]" />
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="font-['Playfair_Display'] text-2xl font-black mb-6">
              Seller
            </h3>

            <ul className="space-y-4 text-white/70">
              {serviceLinks.map((item) => (
                <motion.li key={item.name} whileHover={{ x: 6 }}>
                  <Link
                    to={item.path}
                    className="hover:text-[#5EEAD4] transition inline-flex items-center gap-2"
                  >
                    <FaArrowRight className="text-xs text-[#0F766E]" />
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="font-['Playfair_Display'] text-2xl font-black mb-6">
              Products
            </h3>

            <ul className="space-y-4 text-white/70">
              {productLinks.map((item) => (
                <motion.li key={item.name} whileHover={{ x: 6 }}>
                  <Link
                    to={item.path}
                    className="hover:text-[#5EEAD4] transition inline-flex items-center gap-2"
                  >
                    <FaArrowRight className="text-xs text-[#0F766E]" />
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Us Column */}
          <motion.div variants={fadeUp}>
            <h3 className="font-['Playfair_Display'] text-2xl font-black mb-6">
              Contact Us
            </h3>

            {/* Company */}
            <div className="mb-6">
              <p className="text-white/40 text-xs uppercase tracking-[2px] mb-3">
                Company
              </p>
              <div className="flex gap-3">
                <span className="text-[#5EEAD4] mt-1 shrink-0">
                  <FaMapMarkerAlt />
                </span>
                <p className="text-white/70 leading-relaxed">
                  Innov8 Okhla 211, Okhla Industrial Estate Phase 3, New Delhi -
                  110020
                </p>
              </div>
            </div>

            {/* Careers */}
            <div className="mb-6">
              <p className="text-white/40 text-xs uppercase tracking-[2px] mb-3">
                Careers
              </p>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    whileHover={{ x: 6 }}
                    className="flex gap-3 group cursor-pointer"
                  >
                    <span className="text-[#5EEAD4] mt-1 shrink-0 group-hover:scale-110 transition">
                      {item.icon}
                    </span>
                    <p className="text-white/70 group-hover:text-white transition">
                      {item.text}
                    </p>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Contact Person — Abhishek */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-white/40 text-xs uppercase tracking-[2px] mb-2">
                Contact Abhishek
              </p>

              <motion.a
                href="tel:+919220475166"
                whileHover={{ x: 6 }}
                className="text-white/70 hover:text-[#5EEAD4] transition inline-flex items-center gap-2 mt-1"
              >
                <FaPhoneAlt className="text-xs text-[#0F766E]" />
                +91 9220475166
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/50 text-sm">
            Copyright © {currentYear} DRUTO. All rights reserved.
          </p>
          <p className="text-white/50 text-sm">
            DRUTO is brand of DRUTO INDIA PVT LTD. CIN: U62020DL2026PTC465572
          </p>

          <div className="flex gap-6 mt-4 md:mt-0 text-white/50 text-sm">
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
