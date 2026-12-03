# Enquiry experience · UX-LEAD-01
Reuse ContactForm and SiteVisitForm patterns. Recommended single readable form with optional details progressively disclosed and a review for WhatsApp. Multi-step flows fit estimator configuration but add unnecessary friction for contact. Default: “Tell us about your project” and two links for Call/WhatsApp. Contact intents selectable as General, Site Visit or Estimate. Site visit request is distinct from appointment confirmation.

Required name, phone (tel/inputmode), locality, residential/commercial, property type, project scope and short description. Optional email, budget including “Not sure / Need consultation”, expected start, preferred visit date/time, design status. Floor plan and reference attachments remain deferred pending approved storage, consent and controls. Budget cannot gate submission.
 
| State | Presentation and behavior |
|---|---|
| Default/focus | Persistent labels, optional text cues, visible ring. Native autocomplete and suitable keyboard. |
| Validation | Inline specific error, aria-describedby and linked error summary on submit. Keep entries, focus summary or first invalid input. |
| Partial/back | Preserve draft in in-memory state during a review; warn before navigating away with personal data. |
| Loading | Label “Sending your enquiry…” and inhibit duplicate action. Preserve accessible status. |
| Failed | “We couldn’t confirm receipt. Try again or call us.” Keep draft, preserve retry idempotency. |
| Delivered | “We’ve received your enquiry” only after approved durable receipt. Clarify that visit timing follows separately. |

WhatsApp: enter → review all displayed data and agreed optional fields → explicit Continue on WhatsApp → open immediately with encoded draft → user manually sends. “Your enquiry is ready. Please send the prefilled message in WhatsApp to complete your request.” Provide Copy enquiry details, Try WhatsApp again, Call or approved web form fallback. Copy must be user-initiated; no analytics payload includes draft or recipient URL query. Treat opened and delivered separately. Candidate numbers remain unconfirmed. Phase 6 approves mechanics, recipient and retries. No preview submits data. Evidence LEAD-01–04/D09; medium complexity, testing on real device bridges required.
