# Phase 4 implementation mapping
Design approval required. No fixes or page creation in Phase 3. Cross-references: component reuse and acceptance in Component Inventory, accessibility/viewport in respective specs. Interpret each row with current routes and ownership in Phase 2 Architecture.

| Workstream and routes | Existing files and reuse | Planned change, required data and acceptance |
|---|---|---|
| Home / and shared header/footer | app/page.tsx, Hero, Navbar, Footer, MobileBottomNav, FloatingButtons, TrustBadges, HowWeWork | Turnkey home, solid nav, labelled proofs and 6-stage process. Preserve estimator/navigation. Requires approved image and scope; one clear H1, no sticky obstruction. BRAND-01–04, UI-01–03, D01/05/06 |
| /about | app/about/page.tsx and shared CTA | Founder profile, verified approved portrait and story. Career not company date. BRAND-03, D01/10 |
| /services and detail | app/services/{page,[slug]/page}.tsx, route data and existing CTA | Hierarchy and scope template. Links/URL unchanged, unique meaningful headings and real examples. D04/05, BRAND-04 |
| Residence, city and other local pages | app/home-interior-ahmedabad, AhmedabadLandingTemplate and localSeoData.ts | Use adaptable sections with genuinely distinct local content; open proposed Gandhinagar only after approval. D05/07, SEO-01 |
| Proposed commercial/renovation | Services framework | Separate case/requirements templates if approved, preserve related links. True access/scopes and suggested CTA. D04/05 |
| /projects and detail | ProjectsCatalog, project pages, ProjectDetailsMapper | Editorial case layouts, preserve galleries, true role and assets per image. BRAND-05/D10 |
| /products, /blog and detail | ProductsCatalog, BlogCatalog, ProductGallery, action components | Preserve existing browse/detail/filter; change only shared shell role and approved imagery. D05 |
| /contact and quote modal | app/contact/page.tsx, ContactForm, SiteVisitForm, QuoteModal | Presentation and states UX, preserve functionality until Phase 6; proper labels and no false-success copy implied. LEAD-01–04, A11Y-01, D09 |
| Estimator / shared estimate | InteriorEstimator, estimator flows, EstimatePublicView, app/estimate/[id] | Design split/stack and item cards without recalculation, verify labels and PDF/share parity. D09/12 |
| Admin quotation | admin/EstimateForm, PDFPreviewModal, AdminLayout | Optional separate visual task preserves stored records, staff forms and data. Regression review required. D12 |
| Deferred technical work | lib/business, schema/metadata, app/api/inquire, lib/admin, public/sw.js | Phase 5 SEO, Phase 6 durable receipt and analytics, independent auth/private cache approvals. REL-01–03, SEO-01–04, D07/09/12 |

Sequence: approve logo/color/type and nav, build bounded shared public primitives, implement Home and agreed templates, migrate only approved content, then stage estimator/shared UI changes with parity tests. Separate technical SEO, delivery and security decisions. Responsive QA covers 13 widths, long EN/GU text, links, keyboard and photos; functional tests use approved preview fixtures. Risks: unapproved content, regression of tools, private data, high media weight and crawl duplication. No production dependencies selected.

## Decision register
Owner approved VIS-01 direction for exploration only. All other selections below need approval. Advantages and alternatives are detailed in the linked topical specs.
| ID | Decision and evidence | Main tradeoff, dependency, complexity and acceptance |
|---|---|---|
| VIS-01 / LOGO-01 | Warm direction and wordmark exploration, D11 | Simpler A vs spatial B/C; low prototype, rights and final metrics review; mono and small-size legibility |
| COLOR-01 / TYPE-01 | Restrained accent, Manrope + Gujarati, D11/A11Y | Local fallback vs hosted subsets; moderate; verified text/UI ratios and glyphs |
| GRID-01 / RESP-01 / NAV-01 | Cap prose, allow tool width, progressive header and no overlaps, UI-01/D05 | Dense nav vs drawer; moderate; 13 widths, zoom and keyboard |
| HOME-01 / PAGE-01 | B sequence with editorial proof, BRAND-01/D06 | Strong A photography vs B discovery; approved media/routes; moderate; next step visible early |
| PHOTO-01 / COMP-01 | Approved cases and reused component anatomy, BRAND-05/D10 | Faster placeholder vs credible work; permissions and complete states; moderate |
| UX-LEAD-01 / QUOTE-01 | One-page enquiry and two-column tools, LEAD-01–04/D09 | Multi-step contact adds friction; calculator stays stepped; moderate/high; truthful receipt and unchanged outputs |
| ADMIN-01 / LANG-01 | Preserve staff tools, reviewed GU equivalents, REL-01/SEO-03 | Separate redesign later; approved texts and templates required; parity and safe locale state |
| A11Y-01 / MOTION-01 / PERF-01 | Keyboard/reflow target and reduced motion, A11Y/PERF findings | More animation and rich assets cost performance; browsers, assistive tech, image evidence; pass audits before launch |
