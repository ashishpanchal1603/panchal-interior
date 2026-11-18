"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, Sofa, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuoteModal } from "./QuoteModalContext";

export default function Navbar() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  if (pathname?.startsWith("/admin")) return null;

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services", hasDropdown: true },
    { label: "Products", href: "/products", hasDropdown: true },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100"
    >
      {/* ── Top Info Bar (md+) ── */}
      <div className="hidden md:block bg-stone-900 text-stone-300 text-[11px]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8 py-2 flex items-center justify-between gap-4 flex-wrap">
          <p className="whitespace-nowrap">
            📍 Factory Address: Near Gota Bridge, Ahmedabad, Gujarat
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <span className="whitespace-nowrap">Mon – Sat: 9:00 AM – 8:00 PM</span>
            <span className="text-stone-600">|</span>
            <a
              href="mailto:info@panchalinterior.com"
              className="hover:text-white transition whitespace-nowrap"
            >
              info@panchalinterior.com
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Nav Row ── */}
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <Link
            href="/"
            aria-label="Panchal Interior Homepage"
            className="flex items-center gap-2.5 group shrink-0 min-w-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-md transition group-hover:scale-105">
              <Sofa className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-base font-black uppercase leading-none tracking-tight truncate">
                Panchal Interior
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-primary font-semibold mt-0.5 whitespace-nowrap">
                Furniture &amp; Turnkey Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links — lg+ only */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative flex items-center gap-0.5 px-2.5 py-2 text-[13px] font-bold whitespace-nowrap rounded-lg transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-primary"
                    : "text-stone-700 hover:text-primary hover:bg-primary/5"
                }`}
              >
                <span className="relative">
                  {link.label}
                  {!isActive(link.href) && (
                    <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full rounded-full" />
                  )}
                </span>
                {link.hasDropdown && (
                  <ChevronDown className="h-3 w-3 opacity-60 shrink-0" />
                )}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 rounded-lg bg-primary/8 -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right: Phone + CTA */}
          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            {/* Phone — icon only on sm/md, full label on lg+ */}
            <a
              href="tel:+919664956491"
              aria-label="Call Panchal Interior"
              className="flex items-center gap-2 group"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition">
                <Phone className="h-4 w-4" />
              </div>
              {/* Text: visible only lg+ */}
              <div className="hidden lg:block leading-tight">
                <span className="block text-[9px] text-stone-400 uppercase tracking-wider font-semibold">
                  Call Us Now
                </span>
                <span className="block text-sm font-bold whitespace-nowrap text-stone-900 group-hover:text-primary transition">
                  +91 96649 56491
                </span>
              </div>
            </a>

            {/* CTA Button — hidden on mobile, visible md+ */}
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="hidden md:inline-flex items-center whitespace-nowrap bg-primary hover:bg-primary-hover text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition"
            >
              Get Free Quote
            </button>

            {/* Hamburger — mobile / tablet only (< lg) */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-stone-100 transition text-stone-700"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile / Tablet Slide-Down Menu (< lg) ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-stone-100 bg-white shadow-lg"
          >
            <div className="max-w-screen-xl mx-auto px-5 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-stone-800 hover:bg-stone-50 hover:text-primary"
                  }`}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown className="h-4 w-4 opacity-40 shrink-0" />
                  )}
                </Link>
              ))}

              {/* Bottom actions */}
              <div className="pt-3 mt-2 border-t border-stone-100 flex flex-col gap-2.5">
                <a
                  href="tel:+919664956491"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 bg-stone-50 hover:bg-stone-100 transition"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="leading-tight">
                    <span className="block text-[9px] text-stone-400 uppercase tracking-wider font-semibold">
                      Call Us Now
                    </span>
                    <span className="block text-sm font-bold text-stone-900">
                      +91 96649 56491
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => { setMobileMenuOpen(false); openQuoteModal(); }}
                  className="w-full rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold py-3 shadow-sm transition"
                >
                  Get Free Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
