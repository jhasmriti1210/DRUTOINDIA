import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  FaLinkedin,
  FaArrowRight,
  FaCheckCircle,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

// Reuse the same Apps Script endpoint your other forms post to, so every
// enquiry lands in one Sheet. Tag this one "founder-contact" so it's easy
// to filter/route to Abhishek on the Sheet/Apps Script side.
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxWpHT82xpx-RI0L0J5h0nApu224enYVJ7ijZXmPbJ_UNiY40zgcotAiLqyJib76lgi/exec";

// If you want the fuller list, swap this for the countryCodes array you
// already have in Contact.jsx.
const countryCodes = [
  { code: "+91", country: "India" },
  { code: "+1", country: "USA/Canada" },
  { code: "+44", country: "UK" },
  { code: "+971", country: "UAE" },
  { code: "+966", country: "Saudi Arabia" },
  { code: "+974", country: "Qatar" },
  { code: "+65", country: "Singapore" },
  { code: "+61", country: "Australia" },
  { code: "+49", country: "Germany" },
  { code: "+33", country: "France" },
];

const enquiryOptions = [
  "Investment",
  "Partnership",
  "Press or speaking",
  "Feedback",
  "Supplying to Druto India",
  "Pricing or a quote",
  "An existing order",
  "Careers",
  "Something else",
];

const reachesFor = [
  "Investment & partnership",
  "Press & speaking",
  "Executive escalations",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const ContactAbhishek = () => {
  const [formData, setFormData] = useState({
    enquiry: "",
    fullName: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.message) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    let toastId;

    try {
      setIsSubmitting(true);
      toastId = toast.loading("Sending your message...");

      const payload = {
        formType: "founder-contact",
        formTitle: "Contact Abhishek",
        timestamp: new Date().toISOString(),
        natureOfEnquiry: formData.enquiry,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone
          ? `${formData.countryCode} ${formData.phone}`
          : "",
        message: formData.message,
      };

      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });

      toast.update(toastId, {
        render: "Message sent — Abhishek will get back to you.",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      setFormData({
        enquiry: "",
        fullName: "",
        email: "",
        countryCode: "+91",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Submission Error:", error);
      if (toastId) {
        toast.update(toastId, {
          render: "Something went wrong. Please try again.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-[#FAF7F2] text-[#1F2937] font-['Inter'] overflow-hidden">
      <section className="pt-28 sm:pt-32 lg:pt-40 pb-14 sm:pb-20 lg:pb-24 relative">
        {/* Soft decorative glows, consistent with the rest of the site */}
        <div className="absolute top-10 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-[#0F766E]/10 rounded-full blur-[100px] sm:blur-[130px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-[#0F172A]/5 rounded-full blur-[110px] sm:blur-[140px]" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 sm:gap-10 lg:gap-14 items-start">
            {/* LEFT: identity + context */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="lg:sticky lg:top-28"
            >
              <motion.div variants={fadeLeft} transition={{ duration: 0.7 }}>
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 mb-5 sm:mb-6">
                  <img
                    src="/founder.png"
                    alt="Abhishek Anand"
                    className="w-full h-full rounded-full object-cover border-4 border-white shadow-xl"
                  />
                  <span className="absolute inset-0 rounded-full ring-1 ring-[#0F766E]/25" />
                </div>

                <h1 className="font-['Playfair_Display'] text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F172A] leading-tight">
                  Abhishek Anand
                </h1>

                <p className="text-[#0F766E] font-semibold text-sm sm:text-base mt-1 mb-4">
                  Founder &amp; Managing Director, Druto India
                </p>

                <a
                  href="https://www.linkedin.com/in/abhishek-anand-972953119/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#0F766E] transition-colors"
                >
                  <FaLinkedin className="text-[#0F766E] text-base" />
                  Connect on LinkedIn
                </a>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3">
                  <a
                    href="mailto:abhishek@drutoindia.com"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#0F766E] transition-colors"
                  >
                    <FaEnvelope className="text-[#0F766E] text-base" />
                    abhishek@drutoindia.com
                  </a>

                  <a
                    href="tel:+919220475166"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#0F766E] transition-colors"
                  >
                    <FaPhoneAlt className="text-[#0F766E] text-base" />
                    +91 9220475166
                  </a>
                </div>
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="text-sm sm:text-[15px] leading-6 sm:leading-7 text-[#4B5563] mt-6 sm:mt-7"
              >
                This channel reaches Abhishek directly. Operational matters —
                quotes, existing orders, sourcing status — are handled faster by
                the relevant team.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-6 sm:mt-8 bg-[#0F172A] text-white rounded-3xl p-5 sm:p-6"
              >
                <p className="font-['Playfair_Display'] text-base sm:text-lg font-black mb-3 sm:mb-4">
                  This line is for
                </p>

                <div className="space-y-2.5 sm:space-y-3">
                  {reachesFor.map((point) => (
                    <div key={point} className="flex items-center gap-3">
                      <FaCheckCircle className="text-[#5EEAD4] shrink-0" />
                      <span className="text-white/80 text-sm">{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT: form */}
            <motion.form
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              onSubmit={handleSubmit}
              className="bg-[#F5F0E6] border border-[#E7DFD2] rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8 md:p-10 shadow-[0_24px_70px_rgba(15,23,42,0.08)] grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
            >
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                  Nature of enquiry
                </label>
                <select
                  name="enquiry"
                  value={formData.enquiry}
                  onChange={handleChange}
                  className="w-full p-3.5 sm:p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                >
                  <option value="">Select...</option>
                  {enquiryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                  Full name <span className="text-[#0F766E]">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full p-3.5 sm:p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                  Email address <span className="text-[#0F766E]">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full p-3.5 sm:p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                  Phone
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="w-full sm:w-32 sm:shrink-0 p-3.5 sm:p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                  >
                    {countryCodes.map((c) => (
                      <option key={c.code + c.country} value={c.code}>
                        {c.code} ({c.country})
                      </option>
                    ))}
                  </select>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="w-full flex-1 p-3.5 sm:p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                  Message <span className="text-[#0F766E]">*</span>
                </label>
                <textarea
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Outline your enquiry, including any relevant background..."
                  className="w-full p-3.5 sm:p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition resize-y"
                />
              </div>

              <div className="md:col-span-2 flex flex-col-reverse sm:flex-row flex-wrap gap-4 items-center sm:justify-between pt-2">
                <p className="text-sm text-[#1F2937]/60 text-center sm:text-left">
                  Abhishek reads every message here personally.
                </p>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={isSubmitting}
                  className={`group w-full sm:w-auto px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-3 transition ${
                    isSubmitting
                      ? "bg-[#0F172A]/60 text-white cursor-not-allowed"
                      : "bg-[#0F172A] hover:bg-[#0F766E] text-white"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <FaArrowRight className="group-hover:translate-x-1 transition" />
                    </>
                  )}
                </motion.button>
              </div>
            </motion.form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactAbhishek;