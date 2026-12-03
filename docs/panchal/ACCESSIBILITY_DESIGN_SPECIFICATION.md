# Accessibility · A11Y-01
Target WCAG 2.2 AA. Ratios in colour tokens are design calculations. Verify real appearance, focus obstruction, keyboard/screen reader and reflow before claiming conformance. Reserve about 44px touch controls where practical. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

- Landmarks, skip link, one H1, logical headings, ordinary links for navigation and buttons for operations. Preserve meaningful image alt and empty alt for decorative assets.
- Header and disclosures: Tab/Shift+Tab through controls, Enter/Space toggles, Escape closes and restores focus, active page aria-current. No hover-only menu.
- Dialog/drawer: initial meaningful focus, trap while modal, Escape/cancel closes, restore trigger, inert background and independent scroll. Sticky controls must not obscure focus.
- Accordion and gallery: named controls, region state, previous/next reachable without swipe; captions and lightbox focus handling.
- Fields: connected labels, required/optional in text, proper input types, grouped legends, focus/error association and announced status. Avoid repeated announcements.
- Tables and cards: real table headers and row names where tabular, visible labels on stacked cards, long description wrap; don't render visual duplicates for AT.
- Test English and Gujarati with keyboard, VoiceOver/NVDA or equivalent, 200% zoom and 320 CSS px reflow, plus reduced-motion media and high-contrast. Check color non-dependence, touch targets and all viewport widths.
 
Dependency browser/device QA; alternative relying solely on automation misses interaction and language. No conformance claim. Maps A11Y-01/02 from audit and D11.
