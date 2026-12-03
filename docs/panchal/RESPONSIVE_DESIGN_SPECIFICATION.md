# Responsive behavior · RESP-01 / NAV-01
Proposed behavior. Phase 1 viewport testing was blocked; no visual certification is implied.

| CSS width | Header, marketing and conversion | Operational layout |
|---|---|---|
| 320 | Menu button, stacked hero and links, one-column proof; only one sticky action with alternate inline links | Single column, quote rows as cards |
| 360 / 375 | Same with larger wrap allowance; verify Gujarati labels and landscape | Expandable summary after configuration |
| 390 / 430 | Optional two sticky actions if measured targets fit; third inline. Footer stacks. | Full-width labels and date fields |
| 768 | Mobile drawer, split hero only where content fits, two-column project/service gallery, founder may split | Summary becomes contextual; quote cards retained where needed |
| 1024 | Compact header/menu until navigation fits; split hero and founder, 2–3 service columns | Two columns when configuration ≥560px; quote table only if rows fit |
| 1280 / 1366 | Full desktop header; three category paths, split gallery; process 3-up | Wide editor with contextual total; readable table and drawer |
| 1440 / 1536 | Maximum marketing grid; larger editorial spreads; form/sidebar | Two columns approx. 64:36; sticky summary below header |
| 1920 / 2560 | Container caps; images may bleed, prose remains bounded | Editor/estimate caps, avoid tiny centered quote modals |

Component matrix: Hero stacks below 768 or on text pressure. Services grids 1/2/3; projects single featured + grid. Gallery wraps thumbnails, never relies on swipe. Founder stacks text then portrait on mobile. Process stacks then 2/3 columns. Verified testimonial uses a single quote panel on mobile. FAQ full-row buttons. Forms single to two columns; footer single/two/four. Modals use mobile full-height scrollable sheet and desktop max-width up to 920px, focus-contained; drawers max 420px desktop, up to viewport width on mobile. Table content may scroll locally only if semantic cards would lose meaning. Resize plus long content with no page overflow.

Sticky mobile bar: use Site Visit first at 320–375, add Call or WhatsApp where two labels fit at 390+. Inline links expose all channels. Suppress bar for forms/keyboard, modal/drawer, footer and short viewport where it crowds content. Reserve safe-area and real measured bar space, ensure no covered focus. Desktop inline links suffice; a single floating action is optional after clutter testing. Alternative full three-action row risks clipping.

Navigation destinations: brand/Home /; Services /services with links /home-interior-ahmedabad, proposed /services/commercial-office-interiors, proposed /services/home-renovation, /modular-kitchen-ahmedabad and /wardrobe-design-ahmedabad under Kitchens & Storage, /custom-furniture-ahmedabad, /services. Projects /projects; About /about; Contact /contact; Site Visit /contact#contact-form; Estimate proposed /contact#estimate; products/blog in footer and contextual links. Proposed routes require approval and available content. Use solid ivory header and sticky only if content offsets are proven. Use disclosure buttons and ordinary links; Tab/Shift+Tab, Enter/Space, Escape returns focus. Active page uses aria-current. Language switch preserves counterparts. Transparent overlay is secondary option only with tested contrast.
Evidence UI-01–03 and D05–06/D09. Moderate complexity; requires browser and localized-length testing. Approval pending.
