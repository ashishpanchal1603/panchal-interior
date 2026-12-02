"use client";

import { businessPhoneLabel, businessTel, businessWhatsApp } from "@/lib/business";
import React from "react";
import { Calendar, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import AnimateOnScroll from "./AnimateOnScroll";

export default function GoogleBusinessProfile() {
  const actions = [
    {
      title: "General Inquiry",
      desc: "Tell us what you want to build and discuss the layout, materials, and quotation.",
      icon: <Calendar className="h-5 w-5" />,
      cta: "Send an Inquiry",
      href: "/contact#general-inquiry",
      color: "hover:border-blue-500/30 hover:bg-blue-50/5 hover:-translate-y-1 hover:shadow-lg",
      iconColor: "text-blue-600 bg-blue-50 border-blue-100 group-hover:bg-blue-600 group-hover:text-white",
      textHover: "group-hover:text-blue-600",
    },
    {
      title: "On-site Service Areas",
      desc: "We visit properties across Ahmedabad, Gandhinagar, and surrounding areas.",
      icon: <MapPin className="h-5 w-5" />,
      cta: "Book Your Free Site Visit",
      href: "/contact#contact-form",
      color: "hover:border-red-500/30 hover:bg-red-50/5 hover:-translate-y-1 hover:shadow-lg",
      iconColor: "text-red-500 bg-red-50 border-red-100 group-hover:bg-red-500 group-hover:text-white",
      textHover: "group-hover:text-red-500",
    },
    {
      title: "Contact Us on WhatsApp",
      desc: "Send us layout sketches or photographs for quick feedback from our designers.",
      icon: <FaWhatsapp className="h-5 w-5" />,
      cta: "Start Chat",
      href: businessWhatsApp("Hi Panchal Interior, I found your business on Google and would like to discuss my interior project."),
      color: "hover:border-emerald-500/30 hover:bg-emerald-50/5 hover:-translate-y-1 hover:shadow-lg",
      iconColor: "text-emerald-500 bg-emerald-50 border-emerald-100 group-hover:bg-emerald-500 group-hover:text-white",
      textHover: "group-hover:text-emerald-600",
    },
    {
      title: "Call Direct Helpline",
      desc: "Speak with Mr. Amit Panchal for quick answers regarding budgets and timelines.",
      icon: <Phone className="h-5 w-5" />,
      cta: `Call ${businessPhoneLabel}`,
      href: businessTel,
      color: "hover:border-primary/30 hover:bg-primary-light/5 hover:-translate-y-1 hover:shadow-lg",
      iconColor: "text-primary bg-primary-light border-primary-cream/50 group-hover:bg-primary group-hover:text-white",
      textHover: "group-hover:text-primary",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-stone-50 border-t border-stone-200/40">
      <div className="max-w-screen-2xl mx-auto px-5 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column - Service area summary */}
          <div className="lg:col-span-5 space-y-6">
            <AnimateOnScroll variant="fadeInUp">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest bg-primary-light px-3.5 py-1.5 rounded-md border border-primary/10">
                <MapPin className="h-3.5 w-3.5 text-primary" /> Gota, Ahmedabad
              </span>
              <h2 className="font-cormorant text-4xl sm:text-5xl font-extrabold text-stone-900 mt-4 leading-tight">
                Book On-site Furniture &amp; Interior Services
              </h2>
              <p className="text-stone-500 text-base sm:text-lg leading-relaxed mt-4">
                Based in Gota, Ahmedabad, we visit your property for consultation, measurements, material selection, carpentry, and installation.
              </p>

            </AnimateOnScroll>
          </div>

          {/* Right Column - Grid of Actions */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {actions.map((act, idx) => (
              <AnimateOnScroll
                key={idx}
                variant="fadeInUp"
                delay={idx * 0.05}
                className={`bg-white border border-stone-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group ${act.color}`}
              >
                <div className="space-y-4">
                  {/* Themed Icon Container */}
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-350 shadow-inner ${act.iconColor}`}>
                    {act.icon}
                  </div>
                  <div>
                    <h3 className={`font-outfit text-stone-900 font-bold text-lg leading-snug transition-colors duration-300 ${act.textHover}`}>
                      {act.title}
                    </h3>
                    <p className="text-stone-500 text-sm mt-2 leading-relaxed">{act.desc}</p>
                  </div>
                </div>

                <div className="pt-5">
                  <a
                    href={act.href}
                    data-site-visit-source={act.href === "/contact#contact-form" ? "service_area_card" : undefined}
                    target={act.href.startsWith("https://") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-sm font-bold text-stone-900 transition duration-300 ${act.textHover}`}
                  >
                    {act.cta}
                    <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
