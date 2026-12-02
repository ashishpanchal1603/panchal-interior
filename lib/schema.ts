import { businessBase, businessPhone } from "./business";

/**
 * Reusable JSON-LD Structured Data Schema Generators for Technical SEO.
 * This library uses the dynamic `NEXT_PUBLIC_SITE_URL` to ensure environment consistency.
 */

export const serviceAreas = ["Ahmedabad", "Gandhinagar", "Gota", "Nikol", "Naroda", "Zundal", "Surrounding areas in Gujarat"];

export const getBaseUrl = (): string => {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://panchal-interior.vercel.app").replace(/\/$/, "");
};

/**
 * Returns the Website Schema.
 * Useful on the main home page to establish search action capability.
 */
export function getWebsiteSchema() {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Panchal Interior",
    "url": baseUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${baseUrl}/products?query={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}

/**
 * Returns the Organization Schema.
 * Describes the business, its service area, and contact information.
 */
export function getOrganizationSchema() {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Panchal Interior & Furniture Solutions",
    "url": baseUrl,
    "@id": `${baseUrl}/#business`,
    "description": `On-site carpentry, customized furniture, and home interiors. ${businessBase}.`,
    "areaServed": serviceAreas,
    "logo": `${baseUrl}/images/hero.png`,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": businessPhone,
      "contactType": "customer service",
      "availableLanguage": ["en", "gu", "hi"]
    }
  };
}

/**
 * Returns the FAQ Schema for search snippet expansion.
 */
export function getFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

/**
 * Returns the Breadcrumb Schema to represent structural paths.
 * @param items Array of breadcrumb segments containing relative path (without baseUrl) and display name.
 */
export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.path.startsWith("http") ? item.path : `${baseUrl}${item.path.startsWith("/") ? "" : "/"}${item.path}`
    }))
  };
}
