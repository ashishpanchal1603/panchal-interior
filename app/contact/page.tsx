import React from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import type { Metadata } from "next";
import { getBaseUrl } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us — Schedule Site Measurement Visit",
  description:
    "Book a site visit or request a quotation for on-site carpentry, customized furniture, and interiors in Ahmedabad and Gandhinagar.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us — Schedule Site Measurement Visit | Panchal Interior",
    description:
      "Book a site visit or request a quotation for on-site carpentry, customized furniture, and interiors in Ahmedabad and Gandhinagar.",
    url: "https://panchal-interior.vercel.app/contact",
    siteName: "Panchal Interior",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://panchal-interior.vercel.app/og-image.jpg",
        width: 1024,
        height: 1024,
        alt: "Contact Panchal Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — Schedule Site Measurement Visit | Panchal Interior",
    description:
      "Book a site visit or request a quotation for on-site carpentry, customized furniture, and interiors in Ahmedabad and Gandhinagar.",
    images: ["https://panchal-interior.vercel.app/og-image.jpg"],
  },
};

export default function ContactPage() {
  const contactFaqs = [
    {
      question: "How do I book a site visit?",
      answer:
        "Share your location and requirements using the contact form. We’ll discuss availability, measurements, and material options before arranging a visit.",
    },
    {
      question: "What is your warranty policy on wood furniture?",
      answer:
        "We offer a 5-year replacement warranty against structural termites and wood-borers on all custom furniture. All soft-closing kitchen baskets and cabinet hardware (from Hettich/Hafele) carry their respective brand warranties up to 10 years.",
    },
    {
      question: "What is the typical timeframe for a modular kitchen setup?",
      answer:
        "The schedule depends on the approved layout, material selections, and site conditions. We discuss the timing for carpentry, fitting, and countertop installation before work begins.",
    },
  ];

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Panchal Interior",
    "description": "Get in touch with Panchal Interior to schedule a site measurement visit in Ahmedabad.",
    "url": `${getBaseUrl()}/contact`,
    "mainEntity": { "@id": `${getBaseUrl()}/#business` },
  };

  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": contactFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      {/* 1. Header Banner */}
      <section className="relative py-16 bg-stone-900 overflow-hidden text-center">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Panchal Interior Gota "
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-15"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 to-stone-900/80" />

        <div className="relative z-10 max-w-4xl mx-auto px-5">
          <span className="text-primary text-xs font-bold uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-md">
            Connect With Us
          </span>
          <h1 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-5">
            Contact Panchal Interior
          </h1>
          <p className="text-stone-400 text-xs sm:text-sm mt-3 max-w-xl mx-auto">
            Tell us about your project to arrange a consultation at your property in Ahmedabad, Gandhinagar, or a surrounding area.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-5 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column (5 Cols): Details & FAQs */}
        <div className="lg:col-span-5 space-y-10">
          {/* Contact Cards Block */}
          <div className="bg-white border border-stone-200/60 rounded-2xl p-6 shadow-sm space-y-6">
            <h2 className="font-cormorant text-xl font-bold text-stone-900 border-b border-stone-100 pb-3">
              Contact & Service Area
            </h2>

            <ul className="space-y-5 text-sm">
              <li className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">
                    Areas We Serve
                  </span>
                  <span className="block text-stone-700 font-semibold leading-relaxed mt-1">
                    Ahmedabad, Gandhinagar, and surrounding areas. Based in Gota, Ahmedabad, Gujarat.
                  </span>
                </div>
              </li>

              <li className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">
                    Hotline Contact
                  </span>
                  <a
                    href="tel:+919664956491"
                    className="block text-stone-900 font-bold hover:text-primary transition mt-1"
                  >
                    +91 96649 56491
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">
                    Email Support
                  </span>
                  <a
                    href="mailto:info@panchalinterior.com"
                    className="block text-stone-700 font-semibold hover:text-primary transition mt-1"
                  >
                    info@panchalinterior.com
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">
                    Site Visits
                  </span>
                  <span className="block text-stone-700 font-semibold mt-1">
                    By appointment at your property
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact FAQs Block */}
          <div className="space-y-4">
            <h3 className="font-outfit text-lg font-bold text-stone-900">Consultation FAQs</h3>
            <FaqAccordion faqs={contactFaqs} />
          </div>
        </div>

        {/* Right Column (7 Cols): Contact Form */}
        <div id="contact-form" className="lg:col-span-7 scroll-mt-24">
          <ContactForm />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 mt-16">
        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-6 flex flex-wrap justify-between items-center gap-4">
          <div>
            <h2 className="font-outfit text-lg font-bold text-stone-900">Plan a Site Visit</h2>
            <p className="text-stone-600 text-sm mt-1">Share your location and furniture requirements so we can arrange a visit to your property.</p>
          </div>
          <a href="#contact-form" className="text-sm font-bold text-primary hover:underline">Book a Site Visit</a>
        </div>
      </section>
    </div>
  );
}
