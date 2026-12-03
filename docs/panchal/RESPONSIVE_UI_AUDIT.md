# Responsive UI audit
Browser and native UI hosts were unavailable in the preceding audit. Untested widths in CSS pixels: 320, 360, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1536, 1920 and 2560. No screenshots or visually confirmed overflow findings.

| Area | Source evidence and visual checks |
|---|---|
| Public shell and home | Existing neutral palette and font hierarchy, common buttons and animated sections. Verify H1 wrapping, readable lengths, spacing and contact hierarchy. |
| Header/mobile | Scrollable mobile menu, fixed bottom bar below md, separate floating WhatsApp at md, independent scroll-top offsets. Verify fixed controls, tap sizes and bottom content clearance. |
| Services, projects, products, blog | Shared card patterns, gallery/media layouts and catalogue filters. Verify card reflow, truncation, thumbnail crops, toggles and image loading. |
| Quotes and calculators | QuoteModal has small-screen viewport sizing, internal scroll, Escape and focus handling. Verify keyboard navigation, large-screen readability and estimator preview layout. |
| Contact, admin and proposals | Booking grid uses one column then two. Verify date controls, errors, form zoom, admin tables and proposal readability. |

| ID | Severity/category | Evidence, impact and expected behavior | Correction, dependency and status |
|---|---|---|---|
| UI-01 | P2 responsive | Shared layout, MobileBottomNav.tsx:19 and FloatingButtons.tsx:40,58. Independently fixed controls could overlap at small widths; expected navigation has clear space and no horizontal scroll. | Reproduce at listed widths and fix the offending element. Browser required, no owner decision, Phase 3. Blocked — tooling or access unavailable. |
| UI-02 | P2 navigation | Shared footer, Footer.tsx:227–229. Privacy Policy, Terms and Sitemap route to Contact, defeating destination labels. | Point sitemap to correct URL and use approved policy destinations. Owner policy content, Phase 4. Confirmed through source inspection. |
| UI-03 | P2 hierarchy | / and /services, app/page.tsx and app/services/page.tsx. Furniture categories and promotional metrics compete with turnkey process. | Put residential/commercial scope, process and verified work higher using existing system. Phase 2 architecture dependency, Phase 3 design. Confirmed through source inspection. |
