# Route inventory
29 page patterns. Direct HTTPS inspection covered all 45 public sitemap URLs, each 200 with Vercel canonical. Ten admin page patterns and one shared estimate pattern were inventoried from source. Seven API handlers were inventoried. Dynamic private IDs were not enumerated. Public pages share root layout and public indexing intent, route metadata and server-rendered/prerenderable shells with client islands. Detail families generate static params, metadata and notFound. Exact build outputs are unverified.

| Static URL (matching app page.tsx) | Intent and key component | Action and disposition |
|---|---|---|
| / | Evaluate contractor, Hero and EstimatorWrapper | Book/WhatsApp, improve turnkey priority |
| /about | Founder and capabilities | Book, correct claims |
| /services | Compare scopes | Detail/consultation, improve hierarchy |
| /products | Browse custom goods, ProductsCatalog | Detail/enquiry, preserve as secondary |
| /projects | Assess work, ProjectsCatalog | Case study, verify evidence |
| /blog | Research, BlogCatalog | Read, check bylines |
| /contact | Book or ask, ContactForm and SiteVisitForm | WhatsApp or send enquiry, improve delivery |
| /interior-designer-ahmedabad | Contractor intent, AhmedabadLandingTemplate | Book, review overlap |
| /home-interior-ahmedabad | Home and renovation intent, same template | Book, differentiate scope |
| /custom-furniture-ahmedabad | Custom pieces, same template | Consult, preserve |
| /modular-kitchen-ahmedabad | Kitchen intent, same template | Consult, preserve |
| /custom-sofa-ahmedabad | Sofa intent, same template | Consult, preserve |
| /wardrobe-design-ahmedabad | Storage intent, same template | Consult, preserve |
| /tv-unit-design-ahmedabad | TV panel intent, same template | Consult, preserve |

| Prefix/template | Every checked slug (append to prefix) | Purpose, action and disposition |
|---|---|---|
| /services/ · app/services/[slug]/page.tsx | custom-furniture, sofa-manufacturing, modular-kitchen, interior-design, electrical-work, painting-services | Compare scope; book/consult. Preserve URLs, revise supported details. |
| /products/ · app/products/[id]/page.tsx | royal-velvet-sofa, modern-chesterfield-sofa, scandinavian-sectional-sofa, floating-oak-tv-unit, sliding-mirror-wardrobe, royal-teak-hydraulic-bed, gloss-acrylic-modular-kitchen | ProductGallery and ProductActions; enquire. Preserve, verify representations. |
| /projects/ · app/projects/[slug]/page.tsx | skyline-premium-villa, luxury-acrylic-kitchen-layout, minimalist-3bhk-apartment, executive-corporate-office, gota-luxury-penthouse, high-gloss-u-shape-kitchen, contemporary-5bhk-villa, sindhu-bhavan-corporate-suite, cozy-2bhk-renovation, walk-in-glass-wardrobe-suite, minimalist-lounge-tv-hub | Case study and site visit/estimate. Preserve galleries, review each record. |
| /blog/ · app/blog/[slug]/page.tsx | modular-kitchen-guide-2026, custom-vs-ready-made-furniture, modern-living-room-designs-2026, sliding-vs-open-wardrobes, modern-tv-unit-paneling-ideas, plan-turnkey-home-interior-budget, top-interior-design-trends-ahmedabad | Research, related links and conversion actions. Preserve, verify bylines and pricing. |

Operational page routes use matching app paths. Admin inherits noindex and nested client admin UI. Preserve workflows; see REL-01. /admin entry, /admin/login sign-in, /admin/dashboard staff navigation, /admin/settings company settings, /admin/price-master price catalogue, /admin/customers customer records, /admin/leads lead management, /admin/estimates proposals, /admin/estimates/new create, /admin/estimates/edit/[id] edit. /estimate/[id] async server lookup, EstimatePublicView, dynamic noindex metadata and customer proposal viewing; preserve and review access.

API routes have matching route.ts files and no page metadata/CTA. POST /api/inquire accepts leads, POST /api/chat serves the chatbot. Staff APIs: /api/admin/customers and /api/admin/estimates GET/POST/PUT/DELETE, /api/admin/leads GET/PUT/DELETE, /api/admin/settings and /api/admin/price-master GET/PUT. Preserve contracts while addressing reliability/auth. API and admin excluded in robots.

Assets/metadata endpoints include /robots.txt, /sitemap.xml, /manifest.webmanifest, /favicon.ico, /icon.png, /apple-icon.png, /sw.js and /og-image.jpg. Sitemap and robots checked live. Fallback route probe returned 404. No authenticated route or mutation exercised.
