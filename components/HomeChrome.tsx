import Link from "next/link";
import { Menu, Sofa } from "lucide-react";
import dynamic from "next/dynamic";
import { businessPhoneLabel, businessTel, generalWhatsApp, siteVisitHref } from "@/lib/business";
import styles from "@/app/home.module.css";

const AIChatbot = dynamic(() => import("./AIChatbot"), { ssr: false });

const navigation = [
  ["Services", "/services"], ["Projects", "/projects"], ["About", "/about"],
  ["Contact", "/contact"], ["Products", "/products"], ["Blog", "/blog"],
];

const localServices = [
  ["Interior designer in Ahmedabad", "/interior-designer-ahmedabad"],
  ["Home interiors", "/home-interior-ahmedabad"],
  ["Modular kitchens", "/modular-kitchen-ahmedabad"],
  ["Custom furniture", "/custom-furniture-ahmedabad"],
  ["Custom sofas", "/custom-sofa-ahmedabad"],
  ["Wardrobe design", "/wardrobe-design-ahmedabad"],
  ["TV unit design", "/tv-unit-design-ahmedabad"],
];

function Brand() {
  return (
    <Link href="/" className={styles.brand}>
      <span className={styles.brandMark}><Sofa aria-hidden="true" /></span>
      Panchal Interior
    </Link>
  );
}

export function HomeHeader() {
  return (
    <header className={styles.header}>
      <div className={`${styles.shell} ${styles.headerRow}`}>
        <Brand />
        <nav aria-label="Main navigation" className={styles.desktopNav}>
          {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link href={siteVisitHref} className={styles.button} data-site-visit-source="header_desktop">Book a Site Visit</Link>
        <details className={styles.mobileMenu} onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.open = false;
        }} onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}>
          <summary><Menu size={19} aria-hidden="true" /> Menu</summary>
          <nav aria-label="Mobile navigation">
            {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <Link href="/#cost-estimator">Cost estimator</Link>
            <Link href={siteVisitHref} className={styles.button} data-site-visit-source="header_mobile">Book a Site Visit</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function HomeFooter({ year, onCopyrightClick }: { year: number; onCopyrightClick: () => void }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.shell}>
        <div className={styles.footerGrid}>
          <div>
            <Brand />
            <p>Complete turnkey interior design and execution.</p>
            <p>Ahmedabad and Gandhinagar</p>
          </div>
          <div><h2>Explore</h2><ul>
            {navigation.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
            <li><Link href="/#cost-estimator">Cost estimator</Link></li>
          </ul></div>
          <div><h2>Local services</h2><ul>
            {localServices.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul></div>
          <div><h2>Contact</h2><ul>
            <li><a href={businessTel}>{businessPhoneLabel}</a></li>
            <li><a href={generalWhatsApp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><Link href={siteVisitHref} data-site-visit-source="footer">Book a Site Visit</Link></li>
          </ul><AIChatbot inline /></div>
        </div>
        <div className={styles.footerBottom}>
          <p className="select-none" onClick={onCopyrightClick}>&copy; {year} Panchal Interior</p>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
