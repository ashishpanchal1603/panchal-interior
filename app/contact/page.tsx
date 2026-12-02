import { businessBase, businessCoverage, businessTel, businessPhoneLabel } from "@/lib/business";
import React from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import type { Metadata } from "next";
import { getBaseUrl } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us — Book a Free Site Visit",
  description:
    "Book a free site visit for on-site carpentry, customized furniture, and interiors in Ahmedabad, Gandhinagar, and surrounding areas.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us — Book a Free Site Visit | Panchal Interior",
    description:
      "Book a free site visit for on-site carpentry, customized furniture, and interiors in Ahmedabad, Gandhinagar, and surrounding areas.",
    url: "/contact",
    siteName: "Panchal Interior",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1024,
        height: 1024,
        alt: "Contact Panchal Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — Book a Free Site Visit | Panchal Interior",
    description:
      "Book a free site visit for on-site carpentry, customized furniture, and interiors in Ahmedabad, Gandhinagar, and surrounding areas.",
    images: ["/og-image.jpg"],
  },
};

export default function ContactPage() {
  const contactFaqs = [
    {
      question: "How do I request a free site visit?",
      answer:
        "Share your locality, furniture requirements, and preferred date, then send the prefilled WhatsApp message. Our team will contact you to confirm availability.",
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
    <div className="bg-stone-50 min-h-screen pb-28 md:pb-20">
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
      <section className="content-shell mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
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
                    {businessBase}<br />{businessCoverage}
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
                    href={businessTel}
                    className="block text-stone-900 font-bold hover:text-primary transition mt-1"
                  >
                    {businessPhoneLabel}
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
                    Free Site Visits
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
        <div id="contact-form" className="min-w-0 scroll-mt-24 lg:col-span-7">
          <ContactForm />
        </div>
      </section>

    </div>
  );
}
