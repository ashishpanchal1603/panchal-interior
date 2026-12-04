import { businessWhatsApp } from "./business";

export const furnitureRequirements = [
  "Modular Kitchen", "Wardrobe", "TV Unit", "Bed & Bedroom Furniture", "Sofa",
  "Pooja Mandir", "Full Home Interior", "Custom Furniture", "Other Carpentry Work",
];
export const visitTimes = ["Morning", "Afternoon", "Evening"];
export const visitBudgets = [
  "Below ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹5,00,000", "₹5,00,000 – ₹10,00,000", "Above ₹10,00,000", "Not Decided Yet",
];

export function indiaDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value;
  return [part("year"), part("month"), part("day")].join("-");
}

export function indianMobile(value: string) {
  const compact = value.trim().replace(/[\s()-]/g, "");
  return /^(?:\+91|91|0)?([6-9][0-9]{9})$/.exec(compact)?.[1];
}

export function siteVisitWhatsApp(details: {
  name: string; mobile: string; area: string; requirement: string;
  budget: string; date: string; time: string; notes: string;
}, projectEnquiry = false) {
  const [year, month, day] = details.date.split("-");
  return businessWhatsApp([
    "Hello Panchal Interior,", "",
    projectEnquiry ? "I would like to request a site visit for my interior project." : "I would like to request a free site visit for furniture work.", "",
    "Name: " + details.name,
    "Mobile Number: " + details.mobile,
    "Area: " + details.area,
    (projectEnquiry ? "Project Requirement: " : "Furniture Requirement: ") + details.requirement,
    "Estimated Budget: " + (details.budget || "Not provided"),
    "Preferred Visit Date: " + [day, month, year].join("/"),
    "Preferred Time: " + (details.time || "No preference"),
    "Additional Requirements: " + (details.notes || "None"),
    "", "Please contact me to confirm the visit.", "", "Thank you.",
  ].join("\n"));
}
