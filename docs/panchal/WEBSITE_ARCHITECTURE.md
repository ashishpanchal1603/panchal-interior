# Website architecture · D05
Provisional pending audit approval. Keep the English root URLs. “Visit” means request a site visit; “Estimate” means discuss an estimate via Contact. Public recommendations use server-rendered/prerendered content + client islands, except admin and shared estimates, which remain operational. Priority is business/SEO/build (H/M/L).
| Existing → recommended URL | Audience, intent and primary/supporting terms | Content, CTA, links and dependency | Priority/action |
|---|---|---|---|
| / → / | Brand discovery; Panchal Interior, turnkey Ahmedabad/Gandhinagar | Core promise, proof and process; Visit; links Home/Office/About/Projects | H/H/H improve |
| /about → /about#founder | Owner trust; Panchal Interior founder story | Approved story, photo when ready; Visit; process and work links | H/M/H improve; founder anchor |
| /services → same | Scope comparison; interior services | Group complete projects and supported trade work; Estimate; links all service sections | H/H/H improve |
| /services/interior-design → same | Design-planning process; design assistance and executing drawings | Design options/fees and responsibilities; Estimate; link home and commercial | H/M/H improve |
| /home-interior-ahmedabad → same | Homeowners; complete home interiors Ahmedabad, 2–4BHK villas | Room planning, possession and design options; Visit; links kitchen/wardrobe/renovation | H/H/H improve |
| — → /services/commercial-office-interiors | Office, commercial and B2B; commercial interior contractor and office fit-out | Scope, access, sequencing and evidence; Estimate; links Ahmedabad/Gandhinagar and work | H/H/H create with evidence |
| — → /services/home-renovation | Existing homes; home renovation Ahmedabad | Retention, disruption, phases; Visit; link residential and cases | H/H/H create with evidence |
| /interior-designer-ahmedabad → same | Ahmedabad contractor intent; turnkey interior contractor/design-build | City coverage, local work and visit process; Visit; link residential/commercial | H/H/H improve; avoid duplicate heading/intent |
| — → /interiors-gandhinagar | Both property types; turnkey interior Gandhinagar, home and office modifiers | Local coverage and genuine local material/visit guidance; Visit; link service pages | H/H/M create when content supports it |
| /modular-kitchen-ahmedabad → same | Kitchen design; layouts and storage | Local intent and proof; discuss kitchen; link service detail | M/H/M improve |
| /wardrobe-design-ahmedabad → same | Wardrobe design, bedroom storage | Layout/material/organization proof; discuss wardrobes; link residential and beds | M/H/M improve |
| /tv-unit-design-ahmedabad → same | TV unit; living-room storage | Electrical/cable planning where scoped; discuss TV unit; link furniture | M/M/M preserve/improve |
| /custom-furniture-ahmedabad → same | Custom furniture and beds | Materials and fit; discuss piece; link /products or /services/custom-furniture | M/H/M improve |
| /custom-sofa-ahmedabad → same | Sofa configuration and furnishing | Examples and choices; discuss sofa; link sofa detail | M/M/M preserve/improve |
| /services/{custom-furniture,sofa-manufacturing,modular-kitchen,electrical-work,painting-services} → same | Service scope; use descriptive titles distinct from local pages | Included options and constraints; discuss scope; links city pages where relevant. Use “Customized Sofas” visible label. | M/M/M preserve and review overlap |
| /projects and /projects/[slug] → same | Compare contractor proof; project type and verified locality | Approved cases, roles and imagery; discuss similar scope; related service/city links | H/M/H improve; each case gated |
| /products and /products/[id] → same | Product-specific intent | Verified illustrative/actual examples; item enquiry; links to services | M/M/L preserve |
| /blog and /blog/[slug] → same | Planning questions | Useful guides and verified byline; see service/visit; link relevant cases | M/M/L preserve/review |
| /contact → /contact#contact-form and /contact#estimate as proposed anchors | Ready to enquire; contact, visit and estimate | Intent-specific copy within one page; phone/WhatsApp/form; verified configuration | H/M/H improve |
| /admin paths, /estimate/[id], /api paths → same | Staff, proposal recipient and APIs; no search users | Preserve existing roles/features; protected access, reliability and indexing review | H/L/H preserve; fixes separately approved |
| — → /gu and approved /gu counterparts | Gujarati discovery and conversion | Fully translated equivalent content, metadata and links | H/H/M staged creation; see multilingual plan |

Dynamic family rows apply to every individual slug enumerated in [Route Inventory](ROUTE_INVENTORY.md), with the item's actual service/product/title and verified locality determining its specific keyword and related links. /services is the execution-services hub, /home-interior-ahmedabad handles living-room and bedroom introductions, and /about#founder avoids an initially thin standalone page. Existing indexing and endpoint roles stay as audited. No redirects proposed. If confirmed overlap justifies a future merge, inventory inbound links and Search Console evidence, choose a sole intent owner, approve a one-hop permanent redirect and update links, canonicals and sitemap.

## Navigation tree
- Desktop: Home (brand) · Services ▾ · Projects · About · Contact · language · Book a Site Visit.
  - Services: Complete Home Interiors · Office & Commercial · Home Renovation · Kitchens & Storage · Custom Furniture · All Services.
- Mobile menu: same labels, service links expandable; sticky row only where space allows, with Call, WhatsApp and Site Visit hierarchy per Phase 3 testing.
- Footer: services, both service areas, selected projects, About, helpful guides, policy destinations and verified contact. Products remain discoverable via furniture and footer.
- Breadcrumbs: Home → parent service/catalogue → detail; always locale-matched. Project detail links back to its service and relevant city. Contextual estimate/quote CTAs reuse existing tools. No standalone estimator or quote route initially.
