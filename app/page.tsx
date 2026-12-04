import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EstimatorWrapper from "@/components/EstimatorWrapper";
import SiteVisitForm from "@/components/SiteVisitForm";
import { businessTel, businessPhoneLabel, generalWhatsApp, siteVisitHref } from "@/lib/business";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "On-site Carpenter & Customized Furniture in Ahmedabad",
  description:
    "On-site carpentry, custom furniture, modular kitchens, and home interiors in Ahmedabad and Gandhinagar. Book a free furniture site visit.",
  alternates: {
    canonical: "/",
  },
};
const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Panchal Interior & Furniture Solutions",
    "url": "https://panchal-interior.vercel.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://panchal-interior.vercel.app/products?query={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

const solutions = [
  { title: "Residential turnkey interiors", copy: "Plan your flat or villa around the way you live, with room layouts, storage, finishes and installation coordinated together.", href: "/home-interior-ahmedabad", image: "home-studio-inspiration.jpg", alt: "Open kitchen and dining room with timber cabinetry and a stone island", link: "Explore home interiors" },
  { title: "Commercial and office interiors", copy: "Shape a workplace around how your team uses it, from reception and workstations to meeting spaces, lighting and finishes.", href: "/services/interior-design", image: "home-office-inspiration.jpg", alt: "Office interior with timber finishes and glazed partitions", link: "Explore interior services" },
  { title: "Complete home renovation", copy: "Update an existing home by planning what to retain, what to replace and how the work will be carried out on site.", href: "/contact", link: "Discuss your renovation" },
];

const services = [
  ["Modular kitchen", "Layouts, cabinetry and storage tailored to your cooking routine.", "/services/modular-kitchen"],
  ["Wardrobe and bedroom", "Built-in wardrobes and bedroom furniture planned around your space.", "/wardrobe-design-ahmedabad"],
  ["Living room and TV units", "Media walls, storage and carpentry that fit the rest of the room.", "/tv-unit-design-ahmedabad"],
  ["Custom furniture", "Furniture and site carpentry made to the dimensions you need.", "/services/custom-furniture"],
  ["Sofa and furnishing", "Seating and upholstery chosen for your layout and daily use.", "/services/sofa-manufacturing"],
  ["Interior execution services", "Coordinate specialists for carpentry, electrical work, painting and finishes.", "/services"],
];

const process = [
  ["Consultation", "Tell us about your property, priorities and what you want to achieve."],
  ["Site visit", "Walk through the space together and discuss measurements and site conditions."],
  ["Planning and design discussion", "Review your drawings or discuss where you need design assistance."],
  ["Material selection and quotation", "Choose materials and review one consolidated quotation for the agreed scope."],
  ["Execution and coordination", "We coordinate procurement and specialists and supervise the agreed work on site."],
  ["Quality review and handover", "Review the completed scope together and discuss any outstanding items."],
];

const faqs = [
  ["Can I bring my own drawings?", "Yes. Share your drawings and we can discuss execution against them. If you are still planning, ask what design assistance is available for your scope."],
  ["Do you work with different budgets?", "Yes. We can discuss priorities, materials and scope for different budgets. A budget is optional when you first enquire."],
  ["Can I ask about a kitchen or wardrobe on its own?", "Yes. We handle complete interiors and selected work such as modular kitchens, wardrobes and custom furniture."],
  ["How do I arrange a site visit?", "Share your locality and a short description of the work. The team can discuss availability and the next steps with you."],
];

export default function HomePage() {
  return (
    <div className={styles.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} />

      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Ahmedabad &amp; Gandhinagar</p>
          <h1 id="home-title">Complete Turnkey Interior <span>Design &amp; Execution</span></h1>
          <p className={styles.heroIntro}>From the first site visit to handover, one team coordinates your home, office or renovation.</p>
          <div className={styles.actions}>
            <Link className={styles.button} href={siteVisitHref} data-site-visit-source="hero">Book a Site Visit</Link>
            <Link className={styles.outline} href="/projects">Explore Our Projects</Link>
          </div>
          <a className={styles.textLink} href={generalWhatsApp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
        <figure className={styles.heroImage}>
          <Image src="/images/home-residence-inspiration.jpg" alt="Warm living room with timber wall panelling and soft neutral seating" fill sizes="(max-width: 767px) 100vw, (max-width: 1760px) 54vw, 940px" preload />
          <figcaption>AI-generated interior inspiration</figcaption>
        </figure>
      </section>

      <div className={styles.trust}>
        <ul className={styles.shell}>
          <li><strong>25+ years</strong><span>Hands-on industry experience</span></li>
          <li><strong>One point of contact</strong><span>From planning to handover</span></li>
          <li><strong>One quotation</strong><span>For the agreed scope</span></li>
          <li><strong>Local execution</strong><span>Ahmedabad and Gandhinagar</span></li>
        </ul>
      </div>

      <section className={styles.section} aria-labelledby="solutions-title">
        <div className={styles.shell}>
          <div className={styles.sectionHead}>
            <div><p className={styles.eyebrow}>What we do</p><h2 id="solutions-title">Complete interior solutions</h2></div>
            <p>We plan, procure and execute the agreed work for homes and businesses, with a single team coordinating the site.</p>
          </div>
          <div className={styles.solutions}>
            {solutions.map(({ title, copy, href, image, alt, link }) => (
              <article key={title}>
                {image && <figure className={styles.solutionImage}>
                  <Image src={"/images/" + image} alt={alt ?? ""} fill sizes="(max-width: 767px) 94vw, (max-width: 1480px) 53vw, 760px" />
                  <figcaption>AI-generated interior inspiration</figcaption>
                </figure>}
                <h3>{title}</h3>
                <p>{copy}</p>
                <Link className={styles.textLink} href={href}>{link}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sand} aria-labelledby="services-title">
        <div className={`${styles.shell} ${styles.section} ${styles.split}`}>
          <div>
            <h2 id="services-title">Room by room</h2>
            <p>Choose a specific service or include it in a complete interior scope.</p>
            <Link className={styles.textLink} href="/services">View all services</Link>
          </div>
          <ul className={styles.serviceList}>
            {services.map(([title, copy, href]) => (
              <li key={title}><h3><Link href={href}>{title}</Link></h3><p>{copy}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.shell} ${styles.sectionHead} ${styles.portfolio}`} aria-labelledby="work-title">
        <div><p className={styles.eyebrow}>Portfolio</p><h2 id="work-title">Explore our projects</h2></div>
        <div><p>Browse the project catalogue, or ask us for examples relevant to the work you’re planning.</p><Link className={styles.outline} href="/projects">Browse project catalogue</Link></div>
      </section>

      <section className={styles.dark} aria-labelledby="process-title">
        <div className={`${styles.shell} ${styles.section} ${styles.split}`}>
          <div>
            <p className={styles.eyebrow}>How we work</p>
            <h2 id="process-title">One point of contact.<br />One complete interior solution.</h2>
            <p>We coordinate materials, specialists and site work under one agreed scope, so you have one team to speak to throughout the project.</p>
          </div>
          <ol className={styles.process}>
            {process.map(([title, copy]) => <li key={title}><div><h3>{title}</h3><p>{copy}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.shell} ${styles.story}`} aria-labelledby="story-title">
        <div className={styles.storyYear}><strong>2000</strong><span>The start of our founder’s career</span></div>
        <div>
          <p className={styles.eyebrow}>The founder’s story</p>
          <h2 id="story-title">25+ years of hands-on industry experience</h2>
          <p>Our founder began his professional journey in 2000 as a carpenter’s helper. Working on site taught him how materials, trades and installation come together. That practical experience informs how Panchal Interior plans and executes projects today.</p>
          <Link className={styles.textLink} href="/about">About Panchal Interior</Link>
        </div>
      </section>

      <div className={styles.sand}>
        <div className={`${styles.section} ${styles.shell} ${styles.split}`}>
          <section>
            <h2>Bring your plans</h2>
            <p>Already working with a designer? Bring your drawings and discuss execution with us. If you’re still deciding on layouts and finishes, we can discuss what design assistance fits your project.</p>
            <Link className={styles.textLink} href="#cost-estimator">Explore the cost estimator</Link>
          </section>
          <section>
            <h2>Where we work</h2>
            <p>We serve homes and businesses across Ahmedabad and Gandhinagar.</p>
            <div className={styles.actions}>
              <Link className={styles.textLink} href="/interior-designer-ahmedabad">Ahmedabad interiors</Link>
              <Link className={styles.textLink} href="/contact">Enquire about Gandhinagar</Link>
            </div>
          </section>
        </div>
      </div>

      <EstimatorWrapper />

      <section className={`${styles.section} ${styles.shell} ${styles.split}`} aria-labelledby="faq-title">
        <h2 id="faq-title">Common questions</h2>
        <div className={styles.faqs}>
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section id="enquiry" className={styles.enquiry} aria-labelledby="enquiry-title">
        <div className={`${styles.section} ${styles.shell} ${styles.split}`}>
          <div>
            <p className={styles.eyebrow}>Project enquiry</p>
            <h2 id="enquiry-title">Tell us what you’re planning.</h2>
            <p>Share your locality and what you’d like done. If you have drawings or a budget in mind, you can share them when we speak.</p>
            <a className={styles.textLink} href={businessTel}>{businessPhoneLabel}</a>
          </div>
          <div className={styles.enquiryForm}><SiteVisitForm projectEnquiry /></div>
        </div>
      </section>
    </div>
  );
}
