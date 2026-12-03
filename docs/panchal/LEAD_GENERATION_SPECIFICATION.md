# Lead generation specification · D09
Retain site visit form, quote modal, phone and WhatsApp, and existing full-home/kitchen/wardrobe estimators. Consolidate validation and lead semantics. Offer “request an estimate” through the same enquiry plumbing with intent preselected. An estimator result is planning guidance and requires verified model assumptions before public price claims.

Required: full name, phone, locality, residential/commercial and project scope, plus a short requirement. Property type when relevant, optional email, preferred date/start window, optional budget including consultation, existing drawings/design help. Keep payload minimal. Phase in optional floor plan/reference files only after private storage, consent, retention and upload safety are approved. Validate type/size and limit access; provide a text-only route if unavailable.

## Channel lifecycle
- Native call opens the dialer. Client records a click, business records a conversation when it occurs.
- WhatsApp opens synchronously with an encoded draft containing consented name/contact, locality, intent, property/scope, timeline, budget and notes if supplied. Avoid private attachments/URLs in the draft. UI says “Review and send in WhatsApp.” Provide a reliable return/fallback path if popup or app is unavailable. A WhatsApp draft is not an acknowledgement.
- Website form: validate and deduplicate server-side with an idempotency token. Confirm only after durable accepted storage or a verifiable destination acknowledgement per the agreed contract. Distinguish retryable failures, invalid fields, duplicate request and acknowledgement. Notify owner with minimal information; alert on delivery failure. Avoid logging contact details and exclude sensitive content from analytics.
- Delivery options: existing vetted mailbox/SMTP has low integration cost but acceptance is not receipt in an inbox; durable storage plus notifications supports retries and audit, with operating cost and retention burden; a consented form/CRM provider reduces implementation but adds processor review and recurring cost. Vercel temporary JSON is unsuitable for the durable record. Owner selects destination and verifies it. No automatic WhatsApp delivery proposed.

Centralize independent verified call number/label, WhatsApp recipient, email, service area and canonical URL in shared typed configuration with server-only credentials. No contact candidates are approved for publication. Validate business-controlled endpoints before QA. Use signed/session-protected admin workflows.

| Event / source | Meaning |
|---|---|
| phone_click, whatsapp_click, free_site_visit_click / client | Interaction only |
| site_visit_form_start, estimate_request / client | Form started or estimate intent request; coarse source/intent only |
| form_submit / client validated | Attempt, not receipt; debounced |
| lead_delivered / server after agreed acknowledgement | Durable event, deduped by internal ID; join in business system only |
| qualified_enquiry / staff | Confirmed fit and actionable next step recorded in lead record |

Reuse existing events with revised semantics where practical. Suppress PII, including WhatsApp URL parameters captured by outbound tracking. Test fake records in isolated stages, network failures, retry, provider response and receipt without sending real customer messages. Dependencies: LEAD-01–04, REL-03, approved recipient and owner retention.
