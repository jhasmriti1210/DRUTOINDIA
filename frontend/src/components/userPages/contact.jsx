import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaIndustry,
  FaHandshake,
  FaUsers,
  FaUpload,
} from "react-icons/fa";
import { toast } from "react-toastify";
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxWpHT82xpx-RI0L0J5h0nApu224enYVJ7ijZXmPbJ_UNiY40zgcotAiLqyJib76lgi/exec";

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

const tabs = [
  {
    id: "msme",
    title: "Become supplier for global buyer through Druto.",
    shortTitle: "Manufacturers",
    icon: <FaIndustry />,
    intro:
      "Share your details ad our Export Management team will contact you for a Readiness Audit.",
  },
  {
    id: "buyer",
    title: "Source manufactured products from India",
    shortTitle: "Procurement",
    icon: <FaHandshake />,
    intro: "Submit your procurement requirements for direct sourcing from our verified network or bespoke OEM Manufacturing.",
  },
  {
    id: "employee",
    title: "Join Druto and lead sourcing & Export Industry.",
    shortTitle: "Prospective Employee",
    icon: <FaUsers />,
    intro: "Join our boots-on-the-ground team and help build the future of cross-border trade.",
  },
];

const countries = [
  "India",
  "United States",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Oman",
  "Kuwait",
  "Germany",
  "United Kingdom",
  "France",
  "Canada",
  "Australia",
  "Singapore",
  "Malaysia",
  "South Africa",
  "Kenya",
  "Nigeria",
  "Other",
];

// Full list of country calling codes (ITU-assigned), sorted by country name
const countryCodes = [
  { code: "+93", country: "Afghanistan" },
  { code: "+355", country: "Albania" },
  { code: "+213", country: "Algeria" },
  { code: "+1684", country: "American Samoa" },
  { code: "+376", country: "Andorra" },
  { code: "+244", country: "Angola" },
  { code: "+1264", country: "Anguilla" },
  { code: "+1268", country: "Antigua and Barbuda" },
  { code: "+54", country: "Argentina" },
  { code: "+374", country: "Armenia" },
  { code: "+297", country: "Aruba" },
  { code: "+61", country: "Australia" },
  { code: "+43", country: "Austria" },
  { code: "+994", country: "Azerbaijan" },
  { code: "+1242", country: "Bahamas" },
  { code: "+973", country: "Bahrain" },
  { code: "+880", country: "Bangladesh" },
  { code: "+1246", country: "Barbados" },
  { code: "+375", country: "Belarus" },
  { code: "+32", country: "Belgium" },
  { code: "+501", country: "Belize" },
  { code: "+229", country: "Benin" },
  { code: "+1441", country: "Bermuda" },
  { code: "+975", country: "Bhutan" },
  { code: "+591", country: "Bolivia" },
  { code: "+387", country: "Bosnia and Herzegovina" },
  { code: "+267", country: "Botswana" },
  { code: "+55", country: "Brazil" },
  { code: "+673", country: "Brunei" },
  { code: "+359", country: "Bulgaria" },
  { code: "+226", country: "Burkina Faso" },
  { code: "+257", country: "Burundi" },
  { code: "+855", country: "Cambodia" },
  { code: "+237", country: "Cameroon" },
  { code: "+1", country: "Canada" },
  { code: "+238", country: "Cape Verde" },
  { code: "+1345", country: "Cayman Islands" },
  { code: "+236", country: "Central African Republic" },
  { code: "+235", country: "Chad" },
  { code: "+56", country: "Chile" },
  { code: "+86", country: "China" },
  { code: "+57", country: "Colombia" },
  { code: "+269", country: "Comoros" },
  { code: "+243", country: "Congo (DRC)" },
  { code: "+242", country: "Congo (Republic)" },
  { code: "+682", country: "Cook Islands" },
  { code: "+506", country: "Costa Rica" },
  { code: "+385", country: "Croatia" },
  { code: "+53", country: "Cuba" },
  { code: "+357", country: "Cyprus" },
  { code: "+420", country: "Czech Republic" },
  { code: "+45", country: "Denmark" },
  { code: "+253", country: "Djibouti" },
  { code: "+1767", country: "Dominica" },
  { code: "+1809", country: "Dominican Republic" },
  { code: "+593", country: "Ecuador" },
  { code: "+20", country: "Egypt" },
  { code: "+503", country: "El Salvador" },
  { code: "+240", country: "Equatorial Guinea" },
  { code: "+291", country: "Eritrea" },
  { code: "+372", country: "Estonia" },
  { code: "+251", country: "Ethiopia" },
  { code: "+679", country: "Fiji" },
  { code: "+358", country: "Finland" },
  { code: "+33", country: "France" },
  { code: "+241", country: "Gabon" },
  { code: "+220", country: "Gambia" },
  { code: "+995", country: "Georgia" },
  { code: "+49", country: "Germany" },
  { code: "+233", country: "Ghana" },
  { code: "+350", country: "Gibraltar" },
  { code: "+30", country: "Greece" },
  { code: "+1473", country: "Grenada" },
  { code: "+1671", country: "Guam" },
  { code: "+502", country: "Guatemala" },
  { code: "+224", country: "Guinea" },
  { code: "+245", country: "Guinea-Bissau" },
  { code: "+592", country: "Guyana" },
  { code: "+509", country: "Haiti" },
  { code: "+504", country: "Honduras" },
  { code: "+852", country: "Hong Kong" },
  { code: "+36", country: "Hungary" },
  { code: "+354", country: "Iceland" },
  { code: "+91", country: "India" },
  { code: "+62", country: "Indonesia" },
  { code: "+98", country: "Iran" },
  { code: "+964", country: "Iraq" },
  { code: "+353", country: "Ireland" },
  { code: "+972", country: "Israel" },
  { code: "+39", country: "Italy" },
  { code: "+1876", country: "Jamaica" },
  { code: "+81", country: "Japan" },
  { code: "+962", country: "Jordan" },
  { code: "+7", country: "Kazakhstan" },
  { code: "+254", country: "Kenya" },
  { code: "+686", country: "Kiribati" },
  { code: "+965", country: "Kuwait" },
  { code: "+996", country: "Kyrgyzstan" },
  { code: "+856", country: "Laos" },
  { code: "+371", country: "Latvia" },
  { code: "+961", country: "Lebanon" },
  { code: "+266", country: "Lesotho" },
  { code: "+231", country: "Liberia" },
  { code: "+218", country: "Libya" },
  { code: "+423", country: "Liechtenstein" },
  { code: "+370", country: "Lithuania" },
  { code: "+352", country: "Luxembourg" },
  { code: "+853", country: "Macau" },
  { code: "+389", country: "Macedonia" },
  { code: "+261", country: "Madagascar" },
  { code: "+265", country: "Malawi" },
  { code: "+60", country: "Malaysia" },
  { code: "+960", country: "Maldives" },
  { code: "+223", country: "Mali" },
  { code: "+356", country: "Malta" },
  { code: "+692", country: "Marshall Islands" },
  { code: "+222", country: "Mauritania" },
  { code: "+230", country: "Mauritius" },
  { code: "+52", country: "Mexico" },
  { code: "+691", country: "Micronesia" },
  { code: "+373", country: "Moldova" },
  { code: "+377", country: "Monaco" },
  { code: "+976", country: "Mongolia" },
  { code: "+382", country: "Montenegro" },
  { code: "+212", country: "Morocco" },
  { code: "+258", country: "Mozambique" },
  { code: "+95", country: "Myanmar" },
  { code: "+264", country: "Namibia" },
  { code: "+674", country: "Nauru" },
  { code: "+977", country: "Nepal" },
  { code: "+31", country: "Netherlands" },
  { code: "+64", country: "New Zealand" },
  { code: "+505", country: "Nicaragua" },
  { code: "+227", country: "Niger" },
  { code: "+234", country: "Nigeria" },
  { code: "+850", country: "North Korea" },
  { code: "+47", country: "Norway" },
  { code: "+968", country: "Oman" },
  { code: "+92", country: "Pakistan" },
  { code: "+680", country: "Palau" },
  { code: "+507", country: "Panama" },
  { code: "+675", country: "Papua New Guinea" },
  { code: "+595", country: "Paraguay" },
  { code: "+51", country: "Peru" },
  { code: "+63", country: "Philippines" },
  { code: "+48", country: "Poland" },
  { code: "+351", country: "Portugal" },
  { code: "+1787", country: "Puerto Rico" },
  { code: "+974", country: "Qatar" },
  { code: "+40", country: "Romania" },
  { code: "+7", country: "Russia" },
  { code: "+250", country: "Rwanda" },
  { code: "+1869", country: "Saint Kitts and Nevis" },
  { code: "+1758", country: "Saint Lucia" },
  { code: "+1784", country: "Saint Vincent and the Grenadines" },
  { code: "+685", country: "Samoa" },
  { code: "+378", country: "San Marino" },
  { code: "+239", country: "Sao Tome and Principe" },
  { code: "+966", country: "Saudi Arabia" },
  { code: "+221", country: "Senegal" },
  { code: "+381", country: "Serbia" },
  { code: "+248", country: "Seychelles" },
  { code: "+232", country: "Sierra Leone" },
  { code: "+65", country: "Singapore" },
  { code: "+421", country: "Slovakia" },
  { code: "+386", country: "Slovenia" },
  { code: "+677", country: "Solomon Islands" },
  { code: "+252", country: "Somalia" },
  { code: "+27", country: "South Africa" },
  { code: "+82", country: "South Korea" },
  { code: "+211", country: "South Sudan" },
  { code: "+34", country: "Spain" },
  { code: "+94", country: "Sri Lanka" },
  { code: "+249", country: "Sudan" },
  { code: "+597", country: "Suriname" },
  { code: "+268", country: "Swaziland" },
  { code: "+46", country: "Sweden" },
  { code: "+41", country: "Switzerland" },
  { code: "+963", country: "Syria" },
  { code: "+886", country: "Taiwan" },
  { code: "+992", country: "Tajikistan" },
  { code: "+255", country: "Tanzania" },
  { code: "+66", country: "Thailand" },
  { code: "+670", country: "Timor-Leste" },
  { code: "+228", country: "Togo" },
  { code: "+676", country: "Tonga" },
  { code: "+1868", country: "Trinidad and Tobago" },
  { code: "+216", country: "Tunisia" },
  { code: "+90", country: "Turkey" },
  { code: "+993", country: "Turkmenistan" },
  { code: "+688", country: "Tuvalu" },
  { code: "+256", country: "Uganda" },
  { code: "+380", country: "Ukraine" },
  { code: "+971", country: "United Arab Emirates" },
  { code: "+44", country: "United Kingdom" },
  { code: "+1", country: "United States" },
  { code: "+598", country: "Uruguay" },
  { code: "+998", country: "Uzbekistan" },
  { code: "+678", country: "Vanuatu" },
  { code: "+379", country: "Vatican City" },
  { code: "+58", country: "Venezuela" },
  { code: "+84", country: "Vietnam" },
  { code: "+967", country: "Yemen" },
  { code: "+260", country: "Zambia" },
  { code: "+263", country: "Zimbabwe" },
];

const formFields = {
  msme: [
    { label: "Name", type: "text", required: true },
    { label: "Company Name", type: "text", required: true },

    { label: "Designation", type: "text", required: true },
    { label: "Contact No. / WhatsApp", type: "tel", required: true },
    { label: "Email", type: "email", required: true },
    { label: "Website", type: "text", required: true },
  ],

  buyer: [
    { label: "Name", type: "text", required: true },
    { label: "Company Name", type: "text", required: true },
    { label: "Contact No. / WhatsApp", type: "tel", required: true },
    { label: "Email", type: "email", required: true },

    { label: "Country", type: "select", required: true, options: countries },
  ],

  employee: [
    { label: "First Name", type: "text", required: true },
    { label: "Last Name", type: "text", required: true },
    { label: "Title / Designation", type: "text", required: true },
    { label: "Email", type: "email", required: true },
    { label: "Phone", type: "tel" },
    {
      label: "Resume / Profile Upload",
      type: "file",
      required: true,
    },
  ],
};

const textAreas = {
  msme: [
    {
      label: "What do you Manufacture?",
      placeholder: "Describe your products...",
      required: true,
    },
  ],
  buyer: [
    {
      label: "Request for Quotation Details / Special Request",
      placeholder:
        "Mention product name, brand preference, quantity, destination, packaging requirements, target price, and delivery expectations...",
      required: true,
    },
  ],
};

const supportPoints = [
  "Exporter onboarding",
  "Documentation support",
  "India sourcing support",
  "Shipment execution",
];

const Contact = () => {
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(
    tabs.some((tab) => tab.id === tabParam) ? tabParam : "msme",
  );
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBotChecked, setIsBotChecked] = useState(false);

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setFormData({});
    setIsBotChecked(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files?.[0];

    setFormData((prev) => ({
      ...prev,
      [fieldName]: file ? file.name : "",
    }));
  };

  const validateRequiredFields = () => {
    const requiredFields = formFields[activeTab].filter(
      (field) => field.required,
    );

    for (const field of requiredFields) {
      if (!formData[field.label]) {
        toast.error(`Please fill ${field.label}`);
        return false;
      }
    }

    const requiredTextAreas = (textAreas[activeTab] || []).filter(
      (field) => field.required,
    );

    for (const field of requiredTextAreas) {
      if (!formData[field.label]) {
        toast.error(`Please fill ${field.label}`);
        return false;
      }
    }

    if (!isBotChecked) {
      toast.error("Please confirm you're not a bot.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateRequiredFields()) return;

    let toastId;

    try {
      setIsSubmitting(true);

      toastId = toast.loading("Submitting your inquiry...");

      const payload = {
        formType: activeTab,
        formTitle: activeTabData?.title,
        timestamp: new Date().toISOString(),
        ...formData,
      };

      // Merge the selected country code into any phone/WhatsApp fields
      // before sending, then drop the helper "*CountryCode" keys.
      formFields[activeTab].forEach((field) => {
        if (field.type === "tel" && formData[field.label]) {
          const dialCode = formData[`${field.label}CountryCode`] || "+91";
          payload[field.label] = `${dialCode} ${formData[field.label]}`;
        }
        delete payload[`${field.label}CountryCode`];
      });

      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      // Since no-cors doesn't allow reading response,
      // assume submission reached Apps Script

      toast.update(toastId, {
        render: "Inquiry submitted successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      setFormData({});
      setIsBotChecked(false);
    } catch (error) {
      console.error("Submission Error:", error);

      if (toastId) {
        toast.update(toastId, {
          render: "Submission failed. Please try again.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
      } else {
        toast.error("Submission failed. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-[#FAF7F2] text-[#1F2937] font-['Inter'] overflow-hidden">
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#0F766E]/10 rounded-full blur-[130px]" />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="max-w-7xl mx-auto px-6 relative"
        >
          <div className="max-w-5xl mx-auto text-center">
            <motion.h1
              variants={fadeUp}
              className="font-['Playfair_Display'] text-3xl md:text-5xl font-black text-[#0F172A] leading-tight"
            >
              Choose the Right Inquiry
              <br />
              for Your Requirement
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg text-[#1F2937]/75 mt-8 max-w-3xl mx-auto leading-8"
            >
              Whether you are a Tier-1 Indian manufacturer scaling exports, a
              global enterprise sourcing from India, or a prospective
              professional, share your detail below.
            </motion.p>
          </div>
        </motion.div>
      </section>

      <section className="pb-28 relative">
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#0F172A]/5 rounded-full blur-[140px]" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-[340px_1fr] gap-10 items-start">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:sticky lg:top-28 bg-[#F5F0E6] border border-[#E7DFD2] rounded-[2rem] p-5 shadow-sm"
            >
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  variants={fadeUp}
                  onClick={() => handleTabChange(tab.id)}
                  className={`w-full flex items-center gap-4 p-5 rounded-2xl text-left transition mb-3 ${
                    activeTab === tab.id
                      ? "bg-[#0F172A] text-white shadow-lg"
                      : "bg-[#FAF7F2] text-[#1F2937] hover:bg-white"
                  }`}
                >
                  <span
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                      activeTab === tab.id
                        ? "bg-[#0F766E] text-white"
                        : "bg-[#0F766E]/10 text-[#0F766E]"
                    }`}
                  >
                    {tab.icon}
                  </span>

                  <span>
                    <span className="block font-bold">{tab.shortTitle}</span>
                    <span
                      className={`block text-xs mt-1 ${
                        activeTab === tab.id
                          ? "text-white/65"
                          : "text-[#1F2937]/55"
                      }`}
                    >
                      {tab.title}
                    </span>
                  </span>
                </motion.button>
              ))}

              <div className="mt-8 bg-[#0F172A] text-white rounded-3xl p-6">
                <p className="font-['Playfair_Display'] text-xl font-black mb-4">
                  We Help With
                </p>

                <div className="space-y-3">
                  {supportPoints.map((point, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <FaCheckCircle className="text-[#5EEAD4] shrink-0" />
                      <span className="text-white/80 text-sm">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="bg-[#F5F0E6] border border-[#E7DFD2] rounded-[2rem] p-8 md:p-10 shadow-[0_24px_70px_rgba(15,23,42,0.08)]"
              >
                <div className="mb-8">
                  <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-black text-[#0F172A] mb-3">
                    {activeTabData?.title}
                  </h2>

                  <p className="text-[#1F2937]/70 leading-7">
                    {activeTabData?.intro}
                  </p>

                  <p className="text-sm text-[#1F2937]/60 mt-5">
                    Fields marked with{" "}
                    <span className="text-[#0F766E] font-bold">*</span> are
                    required.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="grid md:grid-cols-2 gap-5"
                >
                  {formFields[activeTab].map((field, index) => (
                    <div key={index}>
                      <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                        {field.label}
                        {field.required && (
                          <span className="text-[#0F766E]"> *</span>
                        )}
                      </label>

                      {field.type === "select" ? (
                        <select
                          name={field.label}
                          value={formData[field.label] || ""}
                          onChange={handleChange}
                          className="w-full p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                        >
                          <option value="">Select option</option>
                          {field.options?.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : field.type === "file" ? (
                        <label className="w-full p-4 rounded-xl border border-dashed border-[#0F766E]/50 bg-[#FAF7F2] outline-none flex items-center gap-3 cursor-pointer hover:bg-white transition">
                          <FaUpload className="text-[#0F766E]" />
                          <span className="text-[#1F2937]/70">
                            {formData[field.label] || "Upload file"}
                          </span>

                          <input
                            type="file"
                            className="hidden"
                            onChange={(e) => handleFileChange(e, field.label)}
                          />
                        </label>
                      ) : field.type === "tel" ? (
                        <div className="flex gap-2">
                          <select
                            value={
                              formData[`${field.label}CountryCode`] || "+91"
                            }
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                [`${field.label}CountryCode`]: e.target.value,
                              }))
                            }
                            className="w-32 shrink-0 p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                          >
                            {countryCodes.map((c) => (
                              <option
                                key={`${c.code}-${c.country}`}
                                value={c.code}
                              >
                                {c.code} ({c.country})
                              </option>
                            ))}
                          </select>

                          <input
                            type="tel"
                            name={field.label}
                            value={formData[field.label] || ""}
                            onChange={handleChange}
                            placeholder="Phone number"
                            className="flex-1 p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                          />
                        </div>
                      ) : (
                        <input
                          type={field.type}
                          name={field.label}
                          value={formData[field.label] || ""}
                          onChange={handleChange}
                          placeholder={field.label}
                          className="w-full p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                        />
                      )}
                    </div>
                  ))}

                  {(textAreas[activeTab] || []).map((area, index) => (
                    <div key={index} className="md:col-span-2">
                      <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                        {area.label}
                        {area.required && (
                          <span className="text-[#0F766E]"> *</span>
                        )}
                      </label>

                      <textarea
                        rows={index === 0 ? 7 : 6}
                        name={area.label}
                        value={formData[area.label] || ""}
                        onChange={handleChange}
                        placeholder={area.placeholder}
                        className="w-full p-4 rounded-xl border border-[#E7DFD2] bg-[#FAF7F2] outline-none focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10 transition"
                      />
                    </div>
                  ))}

                  <div className="md:col-span-2 bg-[#FAF7F2] border border-[#E7DFD2] rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <p className="font-semibold text-[#0F172A]">
                      Confirm that you are not a bot{" "}
                      <span className="text-[#0F766E]">*</span>
                    </p>

                    <label className="flex items-center gap-3 bg-white border border-[#E7DFD2] rounded-xl px-5 py-4 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isBotChecked}
                        onChange={(e) => setIsBotChecked(e.target.checked)}
                        className="w-5 h-5"
                      />

                      <span className="text-sm font-medium">I'm not a bot</span>
                    </label>
                  </div>

                  <div className="md:col-span-2 flex flex-wrap gap-4 items-center justify-between pt-3">
                    <p className="text-sm text-[#1F2937]/60">
                      Our team will review your inquiry and respond with the
                      next steps.
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      type="submit"
                      disabled={isSubmitting}
                      className={`group px-8 py-4 rounded-full font-semibold flex items-center gap-3 transition ${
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
                          Submit Inquiry
                          <FaArrowRight className="group-hover:translate-x-1 transition" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
