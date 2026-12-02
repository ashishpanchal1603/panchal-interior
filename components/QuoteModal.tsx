"use client";

import { businessWhatsApp } from "@/lib/business";
import { useState, useEffect, useRef } from "react";
import { useQuoteModal } from "./QuoteModalContext";
import { X, CheckCircle2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CustomSelect from "./CustomSelect";
import { trackConversion } from "@/lib/gtag";
import { useToast } from "@/components/admin/Toast";

const interestOptions = [
  { value: "", label: "General Inquiry / Custom Project" },
  { value: "Custom Furniture", label: "Custom Furniture" },
  { value: "Sofa Manufacturing", label: "Customized Sofas" },
  { value: "Modular Kitchen", label: "Modular Kitchen" },
  { value: "Interior Design", label: "Interior Design" },
  { value: "Electrical Work", label: "Electrical Work" },
  { value: "Painting Services", label: "Painting Services" },
  { value: "Royal Velvet Sofa Set", label: "Royal Velvet Sofa Set" },
  { value: "Classic Chesterfield Sofa", label: "Classic Chesterfield Sofa" },
  { value: "Scandinavian L-Shape Sectional", label: "Scandinavian L-Shape Sectional" },
  { value: "Floating Oak & Marble TV Console", label: "Floating Oak & Marble TV Console" },
  { value: "Luxurious Glass Profile Sliding Wardrobe", label: "Glass Profile Sliding Wardrobe" },
  { value: "Premium Teak Wood Hydraulic Storage Bed", label: "Teak Wood Hydraulic Bed" },
  { value: "German High-Gloss Acrylic Kitchen", label: "German Acrylic Modular Kitchen" },
  { value: "__other__", label: "✏️ Other / Type Custom Requirement" },
];

const propertyTypeOptions = [
  { value: "", label: "Select Property Type" },
  { value: "1-2 BHK Flat", label: "1-2 BHK Flat" },
  { value: "3-4 BHK Flat / Penthouse", label: "3-4 BHK Flat / Penthouse" },
  { value: "Independent Villa", label: "Independent Villa" },
  { value: "Commercial / Office", label: "Commercial / Office" },
  { value: "Single Room / Custom Piece", label: "Single Room / Custom Piece" }
];

const budgetRangeOptions = [
  { value: "", label: "Select Budget Range" },
  { value: "Under ₹1.5 Lakhs", label: "Under ₹1.5 Lakhs" },
  { value: "₹1.5 Lakhs - ₹3 Lakhs", label: "₹1.5 Lakhs - ₹3 Lakhs" },
  { value: "₹3 Lakhs - ₹6 Lakhs", label: "₹3 Lakhs - ₹6 Lakhs" },
  { value: "₹6 Lakhs - ₹10 Lakhs", label: "₹6 Lakhs - ₹10 Lakhs" },
  { value: "₹10 Lakhs - ₹15 Lakhs", label: "₹10 Lakhs - ₹15 Lakhs" },
  { value: "₹15 Lakhs+", label: "₹15 Lakhs+" }
];

const timelineOptions = [
  { value: "", label: "Select Preferred Timeline" },
  { value: "Immediate (Within 15 days)", label: "Immediate (Within 15 days)" },
  { value: "Within 1 Month", label: "Within 1 Month" },
  { value: "2-3 Months", label: "2-3 Months" },
  { value: "Planning phase (> 3 months)", label: "Planning phase (> 3 months)" }
];

export default function QuoteModal() {
  const { isOpen, closeQuoteModal, prefilledItem } = useQuoteModal();
  const { showToast } = useToast();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [customInterest, setCustomInterest] = useState("");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  // Sync prefilled interest when modal opens
  useEffect(() => {
    const targetInterest = interestOptions.find((option) => option.label === prefilledItem)?.value ?? prefilledItem;
    if (isOpen) {
      const timer = setTimeout(() => {
        setInterest(targetInterest);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [prefilledItem, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement;
    dialogRef.current?.focus();
    return () => { if (previous instanceof HTMLElement) previous.focus(); };
  }, [isOpen]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setTimeout(() => {
        setName("");
        setPhone("");
        setEmail("");
        setInterest("");
        setCustomInterest("");
        setLocation("");
        setPropertyType("");
        setBudgetRange("");
        setTimeline("");
        setMessage("");
        setSuccess(false);
        setLoading(false);
        setPhoneError("");
      }, 300);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      showToast("Please fill in your name and phone number.", "error");
      return;
    }

    // Phone number validation (exactly 10 digits with optional +91 / 0)
    const cleanedPhone = phone.replace(/\D/g, "");
    const isPhoneValid =
      cleanedPhone.length === 10 ||
      (cleanedPhone.length === 12 && cleanedPhone.startsWith("91")) ||
      (cleanedPhone.length === 11 && cleanedPhone.startsWith("0"));

    if (!isPhoneValid) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    } else {
      setPhoneError("");
    }

    setLoading(true);

    // Resolve final requirement value
    const finalInterest =
      interest === "__other__"
        ? customInterest.trim() || "Custom / Other"
        : interest;

    // Build a nicely formatted WhatsApp message
    const lines = [
      `🏠 *New Quote Request — Panchal Interior*`,
      ``,
      `👤 *Name:* ${name}`,
      `📞 *Phone:* ${phone}`,
      email ? `✉️ *Email:* ${email}` : null,
      location ? `📍 *Location:* ${location}` : null,
      finalInterest ? `🛠️ *Requirement:* ${finalInterest}` : `🛠️ *Requirement:* General Inquiry`,
      propertyType ? `🏢 *Property Type:* ${propertyType}` : null,
      budgetRange ? `💰 *Budget Range:* ${budgetRange}` : null,
      timeline ? `⏰ *Timeline:* ${timeline}` : null,
      message ? `📝 *Message:* ${message}` : null,
      ``,
      `_Sent via panchalinterior.com_`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const whatsappUrl = businessWhatsApp(lines);

    // Track conversion
    trackConversion({
      eventName: "quote_form_submit",
      serviceSelected: interestOptions.find((option) => option.value === interest)?.label || "General Inquiry",
      buttonSource: "quote_modal_form",
    });

    // Show success state then open WhatsApp
    setSuccess(true);
    setLoading(false);

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setTimeout(() => {
        closeQuoteModal();
      }, 2000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuoteModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-dialog-title"
            tabIndex={-1}
            onKeyDown={(event) => {
              if (event.key === "Escape") closeQuoteModal();
              if (event.key !== "Tab") return;
              const controls = [...event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)")].filter((control) => control.getClientRects().length);
              const first = controls[0];
              const last = controls.at(-1);
              if (event.shiftKey && (document.activeElement === first || document.activeElement === event.currentTarget)) {
                event.preventDefault();
                last?.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
              }
            }}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full min-w-0 h-full sm:h-auto max-h-dvh sm:max-h-[90dvh] sm:max-w-2xl xl:max-w-3xl sm:rounded-2xl bg-white shadow-2xl z-10 border border-stone-100 flex flex-col sm:my-0 overflow-hidden"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-stone-100 bg-stone-50 px-4 py-3 sm:px-6 rounded-t-2xl">
              <h3 id="quote-dialog-title" className="text-xl font-bold text-stone-900">
                Request a Free Quote
              </h3>
              <button
                onClick={closeQuoteModal}
                aria-label="Close quote request"
                className="rounded-full p-2.5 text-stone-400 hover:bg-stone-200 hover:text-stone-700 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form Content */}
            <div className="min-h-0 flex-grow overflow-y-auto p-4 sm:p-6">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="rounded-full bg-emerald-50 p-4 text-emerald-600 mb-4">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <h4 className="text-2xl font-bold text-stone-900 mb-2">
                    Quote Sent on WhatsApp! 🎉
                  </h4>
                  <p className="text-stone-600 max-w-sm">
                    Thank you, <span className="font-semibold">{name}</span>! Your quote details are being opened in WhatsApp. Our team will respond shortly.
                  </p>
                  <button
                    onClick={closeQuoteModal}
                    className="mt-6 text-sm text-stone-500 hover:text-stone-800 underline transition"
                  >
                    Close Window
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ramesh Patel"
                        className="w-full rounded-lg border border-stone-200 px-4 py-2.5 text-stone-800 placeholder-stone-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (phoneError) setPhoneError("");
                        }}
                        placeholder="Enter your mobile number"
                        className={`w-full rounded-lg border px-4 py-2.5 text-stone-800 placeholder-stone-400 focus:outline-none transition text-sm ${
                          phoneError 
                            ? "border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400" 
                            : "border-stone-200 focus:border-primary focus:ring-1 focus:ring-primary"
                        }`}
                      />
                      {phoneError && (
                        <p className="text-red-500 text-[10px] mt-1 font-semibold">{phoneError}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Location / Area in Ahmedabad *
                      </label>
                      <input
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Gota / Satellite"
                        className="w-full rounded-lg border border-stone-200 px-4 py-2.5 text-stone-800 placeholder-stone-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. ramesh@example.com"
                        className="w-full rounded-lg border border-stone-200 px-4 py-2.5 text-stone-800 placeholder-stone-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Requirement
                      </label>
                      <CustomSelect
                        value={interest}
                        onChange={(val) => {
                          setInterest(val);
                          if (val !== "__other__") setCustomInterest("");
                        }}
                        options={[
                          ...interestOptions,
                          { value: "__other__", label: "✏️ Other / Type Custom Requirement" },
                        ]}
                        placeholder="General Inquiry"
                      />
                      {/* Show text input when "Other" is selected */}
                      {interest === "__other__" && (
                        <input
                          type="text"
                          autoFocus
                          value={customInterest}
                          onChange={(e) => setCustomInterest(e.target.value)}
                          placeholder="Describe your requirement..."
                          className="mt-2 w-full rounded-lg border border-primary px-4 py-2.5 text-stone-800 placeholder-stone-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition text-sm"
                        />
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Property Type
                      </label>
                      <CustomSelect
                        value={propertyType}
                        onChange={setPropertyType}
                        options={propertyTypeOptions}
                        placeholder="Select Property Type"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Budget Range
                      </label>
                      <CustomSelect
                        value={budgetRange}
                        onChange={setBudgetRange}
                        options={budgetRangeOptions}
                        placeholder="Select Budget Range"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Preferred Timeline
                      </label>
                      <CustomSelect
                        value={timeline}
                        onChange={setTimeline}
                        options={timelineOptions}
                        placeholder="Select Preferred Timeline"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                      Project Details / Message (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your preferences..."
                      className="w-full rounded-lg border border-stone-200 px-4 py-2 text-stone-800 placeholder-stone-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition resize-none text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 shadow-md transition disabled:opacity-75 cursor-pointer text-sm"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Opening WhatsApp...
                      </>
                    ) : (
                      <>
                        {/* WhatsApp SVG icon */}
                        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Send via WhatsApp
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
