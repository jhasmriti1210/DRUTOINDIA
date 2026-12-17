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
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxWpHT82xpx-RI0L0J5h0nApu224enYVJ7ijZXmPbJ_UNiY40zgcotAiLqyJib76lgi/exec";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const tabs = [
  {
    id: "msme",
    title: "Become supplier for global buyer through Druto.",
    shortTitle: "Become a Supplier",
    icon: <FaIndustry />,
    intro:
      "Share your details and our Export Management team will contact you for a Readiness Audit.",
  },
  {
    id: "buyer",
    title: "Source manufactured products from India",
    shortTitle: "Procurement",
    icon: <FaHandshake />,
    intro:
      "Submit your procurement requirements for direct sourcing from our verified network or bespoke OEM Manufacturing.",
  },
  {
    id: "call",
    title: "Schedule a call",
    shortTitle: "Schedule a call",
    icon: <FaCalendarAlt />,
    intro: "We confirm a time within 1 working day.",
    submitLabel: "Request the call",
  },
  {
    id: "employee",
    title: "Join Druto and lead sourcing & Export Industry.",
    shortTitle: "Prospective Employee",
    icon: <FaUsers />,
    intro:
      "Join our boots-on-the-ground team and help build the future of cross-border trade.",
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
  call: [
    { label: "Name", type: "text", required: true },
    { label: "Work email", type: "email", required: true },
    {
      label: "Phone",
      type: "tel",
      required: true,
      hasWhatsappCheckbox: true,
    },
    { label: "Company", type: "text", required: true },
    {
      label: "Best time, your time",
      type: "select",
      required: true,
      options: ["Morning", "Afternoon", "Evening"],
      fullWidth: true,
    },
  ],
  employee: [
    { label: "First Name", type: "text", required: true },
    { label: "Last Name", type: "text", required: true },
    { label: "Title / Designation", type: "text", required: true },
    { label: "Email", type: "email", required: true },
    { label: "Phone", type: "tel" },
    { label: "Resume / Profile Upload", type: "file", required: true },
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
  call: [
    {
      label: "About the part",
      placeholder:
        "What it is, roughly how many, and what you need from the call",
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

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setFormData({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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

      toast.update(toastId, {
        render:
          activeTab === "call"
            ? "Call request submitted! We confirm a time within 1 working day."
            : "Inquiry submitted successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      setFormData({});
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
    <main className="min-h-screen bg-[#FAF7F2] font-['Inter'] text-[#1F2937]">
      {/* TOP DARK NAVY GRID HERO */}
      <section
        className="relative overflow-hidden pb-36 pt-32 md:pb-40 md:pt-36"
        style={{ backgroundColor: "#0B1D3A" }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#0F766E]/25 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <h1 className="font-serif text-4xl font-semibold tracking-[-0.02em] text-white sm:text-5xl md:text-[3.25rem]">
              How can we help?
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
              Choose the right inquiry for your requirement. Someone from our
              team will typically reply within 1 working day.
            </p>

            {/* Horizontal Pill Tabs */}
            <div className="mt-10 flex flex-wrap gap-3">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? "border-white bg-white text-[#0B1D3A] shadow-lg"
                        : "border-white/25 bg-white/[0.04] text-slate-200 hover:border-white/60 hover:bg-white/10"
                    }`}
                  >
                    <span
                      className={isActive ? "text-[#0F766E]" : "text-teal-300"}
                    >
                      {tab.icon}
                    </span>
                    {tab.shortTitle}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* OVERLAPPING FORM CARD + RIGHT SIDEBAR */}
      <section className="relative z-20 -mt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* LEFT: White Overlapping Form Card (8 cols) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.16)] sm:p-10"
                >
                  <div className="mb-8 border-b border-slate-100 pb-6">
                    <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#0F172A] sm:text-3xl">
                      {activeTabData?.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {activeTabData?.intro}
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="grid gap-5 md:grid-cols-2"
                  >
                    {formFields[activeTab].map((field, index) => (
                      <div
                        key={index}
                        className={field.fullWidth ? "md:col-span-2" : ""}
                      >
                        <label className="mb-1.5 block text-sm font-semibold text-[#0F172A]">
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
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
                          >
                            <option value="">Select option</option>
                            {field.options?.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : field.type === "file" ? (
                          <label className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-dashed border-[#0F766E]/60 bg-slate-50 px-4 py-3 text-sm text-slate-600 transition hover:bg-teal-50/40">
                            <FaUpload className="text-[#0F766E]" />
                            <span className="truncate">
                              {formData[field.label] || "Upload file"}
                            </span>
                            <input
                              type="file"
                              className="hidden"
                              onChange={(e) => handleFileChange(e, field.label)}
                            />
                          </label>
                        ) : field.type === "tel" ? (
                          <>
                            <div className="flex gap-2">
                              <select
                                value={
                                  formData[`${field.label}CountryCode`] || "+91"
                                }
                                onChange={(e) =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    [`${field.label}CountryCode`]:
                                      e.target.value,
                                  }))
                                }
                                className="w-28 shrink-0 rounded-lg border border-slate-300 bg-white px-2.5 py-3 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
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
                                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
                              />
                            </div>

                            {field.hasWhatsappCheckbox && (
                              <label className="mt-2.5 flex cursor-pointer items-center gap-2 text-xs text-slate-600 sm:text-sm">
                                <input
                                  type="checkbox"
                                  checked={Boolean(
                                    formData["Contact me on WhatsApp"],
                                  )}
                                  onChange={(e) =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      "Contact me on WhatsApp":
                                        e.target.checked,
                                    }))
                                  }
                                  className="h-4 w-4 rounded border-slate-300 accent-[#0F766E]"
                                />
                                Contact me on WhatsApp at this number
                              </label>
                            )}
                          </>
                        ) : (
                          <input
                            type={field.type}
                            name={field.label}
                            value={formData[field.label] || ""}
                            onChange={handleChange}
                            placeholder={field.label}
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
                          />
                        )}
                      </div>
                    ))}

                    {(textAreas[activeTab] || []).map((area, index) => (
                      <div key={index} className="md:col-span-2">
                        <label className="mb-1.5 block text-sm font-semibold text-[#0F172A]">
                          {area.label}
                          {area.required && (
                            <span className="text-[#0F766E]"> *</span>
                          )}
                        </label>
                        <textarea
                          rows={index === 0 ? 5 : 4}
                          name={area.label}
                          value={formData[area.label] || ""}
                          onChange={handleChange}
                          placeholder={area.placeholder}
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
                        />
                      </div>
                    ))}

                    {/* Submit Row */}
                    <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center md:col-span-2">
                      <p className="text-xs text-slate-500">
                        {activeTab === "call"
                          ? "We confirm a time within 1 working day."
                          : "Fields marked with * are required."}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className={`group inline-flex items-center gap-2.5 rounded-lg px-7 py-3.5 text-sm font-semibold text-white transition ${
                          isSubmitting
                            ? "cursor-not-allowed bg-[#0B1D3A]/60"
                            : "bg-[#0B1D3A] hover:bg-[#0F766E]"
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <svg
                              className="h-4 w-4 animate-spin"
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
                            {activeTabData?.submitLabel || "Submit Inquiry"}
                            <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT: "Rather not fill a form?" Sidebar + Support + Our Office (4 cols) */}
            <aside className="space-y-6 lg:col-span-4 lg:pt-32">
              {/* Rather not fill a form? (Unified White Card) */}
              <div>
                <h3 className="font-sans text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                  Rather not fill a form?
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  A person answers each of these.
                </p>

                <div className="mt-5 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_14px_38px_-14px_rgba(15,23,42,0.12)]">
                  {/* WhatsApp Row */}
                  <a
                    href="https://wa.me/919220475166"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50/80"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition-transform duration-200 group-hover:scale-105">
                      <FaWhatsapp className="text-lg" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-500">
                        WhatsApp
                      </p>
                      <p className="truncate text-sm font-semibold text-[#0F172A] sm:text-[15px]">
                        +91 92204 75166
                      </p>
                    </div>
                    <FaArrowRight className="shrink-0 text-xs text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#0F172A]" />
                  </a>

                  {/* Email Row */}
                  <a
                    href="mailto:info@drutoindia.com"
                    className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50/80"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-transform duration-200 group-hover:scale-105">
                      <FaEnvelope className="text-base" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-500">
                        Email
                      </p>
                      <p className="truncate text-sm font-semibold text-[#0F172A] sm:text-[15px]">
                        info@drutoindia.com
                      </p>
                    </div>
                    <FaArrowRight className="shrink-0 text-xs text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#0F172A]" />
                  </a>

                  {/* Call Row */}
                  <a
                    href="tel:+919220475166"
                    className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50/80"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-transform duration-200 group-hover:scale-105">
                      <FaPhoneAlt className="text-sm" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-500">Call</p>
                      <p className="truncate text-sm font-semibold text-[#0F172A] sm:text-[15px]">
                        +91 92204 75166
                      </p>
                    </div>
                    <FaArrowRight className="shrink-0 text-xs text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#0F172A]" />
                  </a>
                </div>
              </div>
              <div className="rounded-2xl bg-[#0F172A] p-6 text-white shadow-lg">
                <p className="mb-4 font-['Playfair_Display'] text-xl font-bold">
                  We Help With
                </p>
                <div className="space-y-3">
                  {supportPoints.map((point, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <FaCheckCircle className="shrink-0 text-[#5EEAD4]" />
                      <span className="text-sm text-white/85">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Our Office (New Delhi HQ) */}
              <div className="pt-2">
                <h3 className="font-sans text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
                  Our office
                </h3>

                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_38px_-14px_rgba(15,23,42,0.12)] transition-all duration-300 hover:border-[#0F766E]/40 hover:shadow-[0_20px_44px_-14px_rgba(15,118,110,0.18)]">
                  {/* Top Illustration Band */}
                  <div className="relative flex items-center justify-center border-b border-slate-100 bg-gradient-to-b from-slate-50/90 to-white px-6 py-7">
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-teal-600/20 bg-teal-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
                      HQ
                    </span>

                    {/* Minimal Line-Art India Gate Icon (New Delhi) */}
                    <svg
                      viewBox="0 0 180 88"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-20 w-auto text-[#4E6A8E]"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="78" x2="168" y2="78" />
                      <rect x="44" y="68" width="92" height="10" />
                      <rect x="52" y="24" width="76" height="44" />
                      <line x1="48" y1="24" x2="132" y2="24" />
                      <rect x="56" y="16" width="68" height="8" />
                      <rect x="68" y="10" width="44" height="6" />
                      <line x1="78" y1="10" x2="102" y2="10" />
                      <path d="M74 78V50a16 16 0 0132 0v28" />
                      <path d="M79 78V51a11 11 0 0122 0v27" />
                      <line x1="62" y1="30" x2="62" y2="62" />
                      <line x1="118" y1="30" x2="118" y2="62" />
                      <line x1="56" y1="36" x2="124" y2="36" />
                    </svg>
                  </div>

                  {/* Bottom Details Row */}
                  <div className="flex items-center justify-between gap-4 px-6 py-5">
                    <div>
                      <h4 className="font-sans text-lg font-bold tracking-[-0.01em] text-[#0F172A]">
                        New Delhi
                      </h4>
                      <p className="mt-0.5 text-sm text-slate-500">
                        Delhi NCR, India
                      </p>
                    </div>
                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-600">
                      IST (UTC+5:30)
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
