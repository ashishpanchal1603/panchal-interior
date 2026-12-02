"use client";

import { ArrowRight } from "lucide-react";
import { siteVisitHref, generalWhatsApp } from "@/lib/business";
import Link from "next/link";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {

  return (
    <section className="relative min-h-[min(40rem,90svh)] w-full overflow-hidden bg-stone-900 flex items-center">
      {/* Background Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 transition-transform duration-10000 scale-105">
        <Image
          src="/images/hero.png"
          alt="Premium Custom Furniture and Interior Design Solutions in Ahmedabad"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />

      {/* Hero Content Container */}
      <div className="relative z-10 content-shell py-14 sm:py-20">
        <div className="max-w-2xl text-left">
          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-md mb-5"
          >
            Complete Home Solutions
          </motion.span>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-cormorant text-[clamp(2rem,5vw,3.75rem)] font-black text-white leading-tight"
          >
            Custom Furniture & <br />
            <span className="text-primary">Interior Design</span> Solutions
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-stone-300 text-base sm:text-lg mt-6 leading-relaxed"
          >
            We come to your location for on-site carpentry, customized furniture, and complete home interiors across Ahmedabad, Gandhinagar, and surrounding areas.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 flex flex-wrap gap-3 sm:mt-10 sm:gap-4"
          >
            <Link href={siteVisitHref} data-site-visit-source="hero"
              className="group flex items-center gap-2 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold min-w-0 py-3.5 px-4 sm:px-7 shadow-lg transition duration-300 cursor-pointer border-none"
            >
              Book Your Free Site Visit
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl border border-white/20 hover:border-white hover:bg-white/10 text-white font-bold min-w-0 py-3.5 px-4 sm:px-7 transition duration-300 cursor-pointer"
            >
              WhatsApp Us
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Indicators (Mock Dots from screenshot) */}
      <div className="absolute bottom-6 right-8 z-10  flex gap-2">
        <button aria-label="Slide 1" className="h-2 w-2 rounded-full bg-primary" />
        <button aria-label="Slide 2" className="h-2 w-2 rounded-full bg-white/50 hover:bg-white transition" />
        <button aria-label="Slide 3" className="h-2 w-2 rounded-full bg-white/50 hover:bg-white transition" />
      </div>

      {/* Bottom overlay bar removed to prevent credential duplication with TrustBadges */}
    </section>
  );
}