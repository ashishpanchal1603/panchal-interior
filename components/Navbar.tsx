"use client";

import { HomeHeader } from "./HomeChrome";

import { siteVisitHref, businessTel, businessPhoneLabel } from "@/lib/business";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, Sofa, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  if (pathname?.startsWith("/admin")) return null;
  if (pathname === "/") return <HomeHeader />;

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
      {/* ── Main Nav Row ── */}
      <div className="content-shell">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">

          {/* Logo */}
          <Link
            href="/"
            aria-label="Panchal Interior Homepage"
            className="flex items-center gap-2.5 group min-w-0 xl:shrink-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-md transition group-hover:scale-105">
              <Sofa className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-base font-black uppercase leading-none tracking-tight truncate">
                Panchal Interior
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-primary font-semibold mt-0.5 truncate">
                Furniture &amp; Turnkey Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links — xl+ */}
          <nav className="hidden xl:flex items-center gap-0.5 xl:gap-2 shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative flex items-center gap-0.5 px-2 py-2 text-[13px] xl:px-2.5 font-bold whitespace-nowrap rounded-lg transition-colors duration-200 ${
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
              href={businessTel}
              aria-label="Call Panchal Interior"
              className="flex items-center gap-2 group"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition">
                <Phone className="h-4 w-4" />
              </div>
              {/* Text: visible only lg+ */}
              <div className="hidden xl:block leading-tight">
                <span className="block text-[9px] text-stone-400 uppercase tracking-wider font-semibold">
                  Call Us Now
                </span>
                <span className="block text-sm font-bold whitespace-nowrap text-stone-900 group-hover:text-primary transition">
                  {businessPhoneLabel}
                </span>
              </div>
            </a>

            {/* CTA Button — hidden on mobile, visible md+ */}
            <Link href={siteVisitHref} data-site-visit-source="header_desktop"
              className="hidden sm:inline-flex items-center whitespace-nowrap bg-primary hover:bg-primary-hover text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition"
            >Book Your Free Site Visit</Link>

            {/* Hamburger — mobile / tablet only (< xl) */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl hover:bg-stone-100 transition text-stone-700"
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
            className="xl:hidden overflow-hidden border-t border-stone-100 bg-white shadow-lg"
          >
            <div className="content-shell max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto py-4">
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
                  href={businessTel}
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
                      {businessPhoneLabel}
                    </span>
                  </div>
                </a>
                <Link href={siteVisitHref} data-site-visit-source="header_mobile" onClick={() => setMobileMenuOpen(false)}
              className="block w-full rounded-xl bg-primary text-center hover:bg-primary-hover text-white text-sm font-bold py-3 shadow-sm transition"
            >Book Your Free Site Visit</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
