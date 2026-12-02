export const businessPhone = "+919925111438";
export const businessPhoneLabel = "+91 99251 11438";
export const businessTel = "tel:" + businessPhone;
export const businessBase = "Based in Gota, Ahmedabad, Gujarat";
export const businessCoverage = "Serving Ahmedabad, Gandhinagar & Surrounding Areas";
export const siteVisitHref = "/contact#contact-form";

export function businessWhatsApp(message: string) {
  return "https://wa.me/" + businessPhone.slice(1) + "?text=" + encodeURIComponent(message);
}

export const generalWhatsApp = businessWhatsApp(
  "Hi Panchal Interior,\n\nI need interior or furniture work.\n\nArea:\nRequirement:\nBudget:\nPreferred Timeline:"
);
