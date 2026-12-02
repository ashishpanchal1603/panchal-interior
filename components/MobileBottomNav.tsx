"use client";

import { siteVisitHref, generalWhatsApp, businessTel } from "@/lib/business";
import React from "react";
import Link from "next/link";
import { Phone, Calculator, Calendar } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function MobileBottomNav() {
  const handleEstimateScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const estimator = document.getElementById("cost-estimator");
    if (estimator) {
      e.preventDefault();
      estimator.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
      <div className="flex items-center justify-between bg-stone-950/95 backdrop-blur-md border border-stone-800/80 px-2 py-2.5 sm:px-4 rounded-2xl shadow-2xl max-w-md mx-auto">
        {/* Call Option */}
        <a
          href={businessTel}
          className="flex flex-col items-center justify-center text-stone-300 hover:text-white active:scale-95 transition-all py-1 px-1.5 sm:px-2.5"
        >
          <Phone className="h-5 w-5 text-primary" />
          <span className="text-[10px] font-bold tracking-wide mt-1">Call Now</span>
        </a>

        {/* Divider */}
        <div className="w-[1px] h-6 bg-stone-800" />

        {/* WhatsApp Option */}
        <a
          href={generalWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center text-stone-300 hover:text-white active:scale-95 transition-all py-1 px-1.5 sm:px-2.5"
        >
          <FaWhatsapp className="h-5 w-5 text-emerald-500" />
          <span className="text-[10px] font-bold tracking-wide mt-1">WhatsApp</span>
        </a>

        {/* Divider */}
        <div className="w-[1px] h-6 bg-stone-800" />

        {/* Calculator/Estimator Option */}
        <Link
          href="/#cost-estimator"
          onClick={handleEstimateScroll}
          className="flex flex-col items-center justify-center text-stone-300 hover:text-white active:scale-95 transition-all py-1 px-1.5 sm:px-2.5"
        >
          <Calculator className="h-5 w-5 text-amber-500" />
          <span className="text-[10px] font-bold tracking-wide mt-1">Estimate</span>
        </Link>

        {/* Divider */}
        <div className="w-[1px] h-6 bg-stone-800" />

        <Link href={siteVisitHref} data-site-visit-source="mobile_bar" className="flex flex-col items-center justify-center whitespace-nowrap rounded-xl bg-primary px-2.5 py-1.5 text-white hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-white">
          <Calendar className="h-5 w-5" aria-hidden="true" />
          <span className="mt-1 text-[10px] font-bold">Free Site Visit</span>
        </Link>
      </div>
    </div>
  );
}
