import { motion } from "framer-motion";
import { Link } from "react-router-dom";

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
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const storyImages = [
  {
    src: "/about1.jpeg",
    alt: "Our Realisation",
  },
  {
    src: "/about2.png",
    alt: "Trust Deficit",
  },
  {
    src: "/about4.png",
    alt: "Tech Enabled Solution",
  },
  {
    src: "/about5.png",
    alt: "Tech Enabled Solution",
  },
];

const About = () => {
  return (
    <main className="bg-[#F5F0E6] text-[#1F2937] font-['Inter'] overflow-hidden">
      {/* =========================================================
          FOUNDER STORY
      ========================================================== */}
      <section className="pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 bg-[#F5F0E6]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 sm:gap-16 lg:gap-12 xl:gap-20 items-center">
            {/* =====================================================
                FOUNDER IMAGE
            ====================================================== */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative flex justify-center pb-12 lg:pb-0"
            >
              <div className="relative w-full max-w-[300px] min-[400px]:max-w-[340px] sm:max-w-[420px] lg:max-w-[440px] xl:max-w-[480px]">
                <motion.img
                  src="/founder.png"
                  alt="Founder"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="
                    block
                    w-full
                    h-auto
                    rounded-[26px]
                    sm:rounded-[30px]
                    shadow-2xl
                    object-contain
                  "
                />

                {/* PURPOSE CARD */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="
                    absolute
                    -bottom-7
                    left-1/2
                    -translate-x-1/2
                    lg:left-6
                    lg:translate-x-0
                    bg-white
                    rounded-2xl
                    shadow-xl
                    border
                    border-[#E7DFD2]
                    px-4
                    py-4
                    sm:px-6
                    sm:py-5
                    w-[92%] sm:w-[90%]
                    lg:w-[85%]
                  "
                >
                  <p className="uppercase tracking-[3px] text-[#0F766E] text-[11px] sm:text-xs font-bold">
                    Our Purpose
                  </p>

                  <h3 className="font-['Playfair_Display'] text-lg sm:text-xl font-black text-[#0F172A] mt-2">
                    Radical Transparency in Global Sourcing
                  </h3>
                </motion.div>
              </div>
            </motion.div>

            {/* =====================================================
                FOUNDER CONTENT
            ====================================================== */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
            >
              {/* EYEBROW */}
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-4 justify-center lg:justify-start mb-6"
              >
                <span className="h-px w-10 bg-[#0F766E]/40 hidden lg:block" />

                <p className="text-[#0F766E] font-semibold text-sm sm:text-base tracking-wide">
                  A message from our founder
                </p>
              </motion.div>

              {/* NAME */}
              <motion.h2
                variants={fadeUp}
                className="
                  font-['Playfair_Display']
                  text-3xl
                  sm:text-4xl
                  lg:text-5xl
                  xl:text-6xl
                  font-black
                  text-[#0F172A]
                  leading-[1.05]
                "
              >
                Abhishek Anand
              </motion.h2>

              {/* ROLE */}
              <motion.p
                variants={fadeUp}
                className="text-[#0F766E] font-medium text-sm sm:text-base mt-2 mb-8"
              >
                Founder & Managing Director, Druto India
              </motion.p>

              {/* QUOTE */}
              <motion.p
                variants={fadeUp}
                className="
                  relative
                  font-['Playfair_Display']
                  text-lg min-[400px]:text-xl
                  sm:text-2xl
                  leading-7 min-[400px]:leading-8
                  sm:leading-9
                  text-[#0F172A]
                  italic
                  pl-4 min-[400px]:pl-6
                  sm:pl-7
                  border-l-2
                  border-[#0F766E]/50
                  mb-7
                  text-left
                "
              >
                Global buyers deserve more than just a list of suppliers. They
                deserve a reliable execution partner backed by real-time
                technology.
              </motion.p>

              {/* DESCRIPTION */}
              <motion.p
                variants={fadeUp}
                className="
                  text-base
                  sm:text-lg
                  leading-7
                  sm:leading-8
                  text-[#4B5563]
                  mb-9
                "
              >
                We designed the Druto system to eliminate the trust gap in
                international trade. Whether you are executing a standard
                sourcing order or developing a custom product line, our team
                manages the factory audits, production, and export freight.
                Through the Druto AI Console, we provide you with verifiable QC
                data and seamless logistics tracking, creating total
                transparency from the Indian factory door to your destination
                port.
              </motion.p>

              {/* CONTACT CARD */}
              <motion.div variants={fadeUp}>
                <Link
                  to="/contact-abhishek"
                  className="
                    group
                    block
                    bg-white
                    rounded-[1.75rem]
                    border
                    border-[#E7DFD2]
                    shadow-[0_18px_50px_rgba(15,23,42,0.08)]
                    px-5 min-[400px]:px-7
                    py-6
                    sm:px-8
                    sm:py-7
                    text-left
                    max-w-md
                    mx-auto
                    lg:mx-0
                    transition-transform
                    hover:-translate-y-0.5
                  "
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="uppercase tracking-[3px] text-[#0F766E] text-[11px] sm:text-xs font-bold mb-3">
                        Founder
                      </p>

                      <h3 className="font-['Playfair_Display'] text-2xl sm:text-[28px] font-black text-[#0F172A] leading-tight">
                        Contact Abhishek
                      </h3>

                      <p className="text-[#4B5563] text-sm sm:text-base leading-6 sm:leading-7 mt-3">
                        Partnerships, sourcing enquiries, and executive
                        escalations.
                      </p>
                    </div>

                    <span
                      className="
                        shrink-0
                        mt-1
                        w-9
                        h-9
                        rounded-full
                        border
                        border-[#0F172A]/15
                        flex
                        items-center
                        justify-center
                        text-[#0F172A]
                        group-hover:bg-[#0F172A]
                        group-hover:text-white
                        group-hover:border-[#0F172A]
                        transition-colors
                      "
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          STORY IMAGES
          ONE COMPLETE IMAGE PER SCREEN
      ========================================================== */}
      <section className="bg-[#F5F0E6]">
        {storyImages.map((item) => (
          <section
            key={item.src}
            className="
              lg:min-h-screen
              w-full
              flex
              items-center
              justify-center
              bg-[#F5F0E6]
              py-4
              sm:py-10
              lg:py-12
            "
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              className="
                w-full
                max-w-[1500px]
                mx-auto
                px-4
                sm:px-6
                lg:px-8
              "
            >
              {/* =================================================
                  IMAGE CONTAINER
              ================================================== */}
              <div
                className="
                  w-full
                  overflow-hidden
                  rounded-[24px]
                  sm:rounded-[30px]
                  lg:rounded-[38px]
                  shadow-[0_18px_60px_rgba(15,23,42,0.16)]
                  bg-white
                "
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="
                    block
                    w-full
                    max-w-full
                    h-auto
                    lg:max-h-[78vh]
                    mx-auto
                    object-contain
                  "
                />
              </div>
            </motion.div>
          </section>
        ))}
      </section>
    </main>
  );
};

export default About;
