import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  show: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0 },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14 },
  },
};

const storyImages = [
  {
    src: "/realisation.png",
    alt: "Our Realisation",
  },
  {
    src: "/trustdeplicit.png",
    alt: "Trust Deficit",
  },
  {
    src: "/techsolution.png",
    alt: "Tech Enabled Solution",
  },
];

const About = () => {
  return (
    <main className="bg-[#F5F0E6] text-[#1F2937] font-['Inter'] overflow-hidden">
      {/* FOUNDER STORY */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-16 lg:pb-2 bg-[#F5F0E6]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-center">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative flex justify-center pb-12 lg:pb-0"
            >
              <div className="relative w-full max-w-[340px] sm:max-w-[420px]">
                <motion.img
                  src="/founder.png"
                  alt="Founder"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-auto rounded-[26px] sm:rounded-[30px] shadow-2xl object-contain"
                />

                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="absolute -bottom-7 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 bg-white rounded-2xl shadow-xl border border-[#E7DFD2] px-5 py-4 sm:px-6 sm:py-5 w-[90%] lg:w-[85%]"
                >
                  <p className="uppercase tracking-[3px] text-[#0F766E] text-[11px] sm:text-xs font-bold">
                    Our Purpose
                  </p>

                  <h3 className="font-['Playfair_Display'] text-lg sm:text-xl font-black text-[#0F172A] mt-2">
                    Simplifying Export Growth
                  </h3>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
            >
              {/* Eyebrow + name block, tied together with a rule instead of a loud label */}
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-4 justify-center lg:justify-start mb-6"
              >
                <span className="h-px w-10 bg-[#0F766E]/40 hidden lg:block" />
                <p className="text-[#0F766E] font-semibold text-sm sm:text-base tracking-wide">
                  A message from our founder
                </p>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-[#0F172A] leading-[1.05]"
              >
                Abhishek Anand
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-[#0F766E] font-medium text-sm sm:text-base mt-2 mb-8"
              >
                Founder & Managing Director, Druto India
              </motion.p>

              {/* Pull-quote treatment for the opening line — it reads as his own words */}
              <motion.p
                variants={fadeUp}
                className="relative font-['Playfair_Display'] text-xl sm:text-2xl leading-8 sm:leading-9 text-[#0F172A] italic pl-6 sm:pl-7 border-l-2 border-[#0F766E]/50 mb-7 text-left"
              >
                Global trade should not be limited by trust gaps or complex
                documentation. I founded Druto India to provide confidence for
                international buyers and a reliable roadmap for Indian MSMEs.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg leading-7 sm:leading-8 text-[#4B5563]"
              >
                Our goal is to simplify international trade by providing a
                structured approach that helps businesses navigate export
                operations while helping overseas buyers source products from
                India through a trusted execution partner.
              </motion.p>

              {/* Signature-style sign-off + contact, separated from the body by a thin rule */}
              <motion.div
                variants={fadeUp}
                className="mt-9 pt-6 border-t border-[#0F172A]/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 justify-center lg:justify-start"
              >
                <span className="font-['Playfair_Display'] italic text-lg text-[#0F172A]">
                  — Abhishek
                </span>

                <a
                  href="mailto:abhishek@drutoindia.com"
                  className="inline-flex items-center gap-2 text-[#0F766E] font-semibold text-sm sm:text-base hover:text-[#0F172A] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 shrink-0"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                  abhishek@drutoindia.com
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STORY IMAGES */}
      <section className="bg-[#F5F0E6] py-6 sm:py-12 lg:py-16 space-y-10 sm:space-y-12 lg:space-y-16">
        {storyImages.map((item) => (
          <div key={item.src} className="w-full px-3 sm:px-6 lg:px-8">
            <motion.img
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              src={item.src}
              alt={item.alt}
              className="w-full h-auto max-h-[760px] object-contain rounded-[20px] sm:rounded-[28px] lg:rounded-[34px] shadow-[0_18px_60px_rgba(15,23,42,0.16)] bg-[#F5F0E6]"
            />
          </div>
        ))}
      </section>

      {/* LEGAL STATUS IMAGE */}
      <section className="bg-[#F5F0E6] py-10 sm:py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.img
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            src="/legalstatus.png"
            alt="Legal Status"
            className="w-full h-auto object-contain rounded-[20px] sm:rounded-[28px] lg:rounded-[32px] shadow-2xl"
          />
        </div>
      </section>
    </main>
  );
};

export default About;
