"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { trackConversion } from "@/lib/gtag";
import { furnitureRequirements, indiaDate, indianMobile, siteVisitWhatsApp, visitBudgets, visitTimes } from "@/lib/siteVisit";

const fieldClass = "block w-full min-w-0 rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-base text-stone-800 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm";

const projectRequirements = ["Residential turnkey interiors", "Commercial and office interiors", "Complete home renovation", ...furnitureRequirements];

export default function SiteVisitForm({ projectEnquiry = false }: { projectEnquiry?: boolean }) {
  const requirements = projectEnquiry ? projectRequirements : furnitureRequirements;
  const [today, setToday] = useState("");
  const [opened, setOpened] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    const refreshDate = () => setToday(indiaDate());
    const frame = requestAnimationFrame(refreshDate);
    window.addEventListener("focus", refreshDate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("focus", refreshDate);
    };
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const mobile = indianMobile(value("mobile"));
    const errors = [
      ["fullName", value("fullName") ? "" : "Enter your full name."],
      ["mobile", mobile ? "" : "Enter a valid 10-digit Indian mobile number."],
      ["area", value("area") ? "" : "Enter your area or locality."],
      ["requirement", requirements.includes(value("requirement")) ? "" : "Choose a requirement."],
      ["visitDate", value("visitDate") >= indiaDate() ? "" : "Choose today or a future date."],
    ];
    for (const [name, error] of errors) {
      const field = form.elements.namedItem(name);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.setCustomValidity(error);
    }
    if (!form.reportValidity() || !mobile) {
      setOpened(false);
      return;
    }

    const url = siteVisitWhatsApp({
      name: value("fullName"), mobile: "+91 " + mobile, area: value("area"),
      requirement: value("requirement"), date: value("visitDate"), time: value("time"),
      budget: value("budget"), notes: value("notes"),
    }, projectEnquiry);
    trackConversion({ eventName: "site_visit_request_submit", buttonSource: "site_visit_form" });
    trackConversion({ eventName: "whatsapp_click", buttonSource: "site_visit_form" });
    window.open(url, "_blank", "noopener,noreferrer");
    setOpened(true);
  }

  return (
    <>
      {projectEnquiry ? <h3>Request a site visit</h3> : <h2 className="font-outfit text-xl font-bold text-stone-900 sm:text-2xl">Book Your Free Site Visit</h2>}
      <p className="mt-2 text-sm text-stone-600" id="visit-availability">
        {projectEnquiry ? "Choose a preferred date. The team will contact you to confirm availability." : "Your preferred visit date and time are subject to availability. Our team will contact you to confirm your free site visit."}
      </p>
      <form
        aria-describedby="visit-availability visit-privacy"
        className="mt-6 space-y-4"
        method="post"
        noValidate
        onSubmit={submit}
        onChange={(event) => {
          const field = event.target;
          if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.setCustomValidity("");
          if (started.current) return;
          started.current = true;
          trackConversion({ eventName: "site_visit_form_start", buttonSource: "site_visit_form" });
        }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="min-w-0 space-y-1 text-sm font-semibold text-stone-700">
            <span>Full Name *</span>
            <input name="fullName" autoComplete="name" required maxLength={100} className={fieldClass} />
          </label>
          <label className="min-w-0 space-y-1 text-sm font-semibold text-stone-700">
            <span>Mobile Number *</span>
            <input name="mobile" type="tel" autoComplete="tel" inputMode="tel" required maxLength={22} className={fieldClass} />
          </label>
          <label className="min-w-0 space-y-1 text-sm font-semibold text-stone-700">
            <span>Area / Locality *</span>
            <input name="area" required maxLength={80} placeholder="e.g. Nikol" className={fieldClass} />
          </label>
          <label className="min-w-0 space-y-1 text-sm font-semibold text-stone-700">
            <span>{projectEnquiry ? "Project requirement" : "Furniture Requirement"} *</span>
            <select name="requirement" required defaultValue="" className={fieldClass}>
              <option value="" disabled>Choose a requirement</option>
              {requirements.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="min-w-0 space-y-1 text-sm font-semibold text-stone-700">
            <span>Preferred Visit Date *</span>
            <input name="visitDate" type="date" min={today || undefined} required className={fieldClass} />
          </label>
          <label className="min-w-0 space-y-1 text-sm font-semibold text-stone-700">
            <span>Preferred Time Slot</span>
            <select name="time" className={fieldClass}>
              <option value="">No preference</option>
              {visitTimes.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <label className="block space-y-1 text-sm font-semibold text-stone-700">
          <span>Estimated Budget</span>
          <select name="budget" className={fieldClass}>
            <option value="">Select a budget (optional)</option>
            {visitBudgets.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="block space-y-1 text-sm font-semibold text-stone-700">
          <span>Additional Requirements</span>
          <textarea name="notes" rows={3} maxLength={500} className={fieldClass} />
        </label>
        <p id="visit-privacy" className="text-sm text-stone-600">
          We use these details to arrange your visit. Share your locality only and leave out your full address. WhatsApp receives the details in the prefilled message.
        </p>
        <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
          <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
          Continue to WhatsApp
        </button>
        <p role="status" className="text-sm text-stone-600">
          {opened ? "Tap Send in WhatsApp to submit your request. If WhatsApp didn’t open, allow pop-ups and try again." : "Tap Send in WhatsApp to complete your request."}
        </p>
      </form>
    </>
  );
}
