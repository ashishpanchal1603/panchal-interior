# Technical architecture plan · D12
Preserve Next.js App Router, React/TypeScript, Tailwind, Vercel, next/image, media galleries and reusable form and catalogue components. Keep server page shells and static params where content allows. Client islands for forms, estimator, modal, mobile state and lightweight tracking. Keep admin/proposals and enquiry processing dynamic and protected. Avoid blocking/indexing issues through per-route metadata and server content.

Keep typed service records and portfolio data with stable IDs, publishable/verified state, locale and area relations. Separate upload/approval notes from public payload. Localize at server templates with shared message and route mapping. Centralize business identity/CTA helpers and metadata base; generate sitemap, alternates and JSON-LD from approved facts. Maintain a redirect register if a justified mapping is later approved. Measure image transfer, LCP and JavaScript before removing helpful functionality.

| Infrastructure choice | Recommendation, tradeoff and approval |
|---|---|
| Repository content | Start with typed content, low runtime cost; staff edits require PR workflow. CMS only if editing throughput genuinely requires owner-facing publishing, with access and subscription review. |
| Lead persistence | Option A vetted destination with acknowledged acceptance, simpler but less control over status. Option B managed durable store with notifications and retries, adds cost, access controls, backups and migration. Owner selects after accepted receipt semantics and volume are known. |
| Project uploads | Defer pending approved privacy and retention. Private approved storage/provider if business need warrants, with scanning, limits and deletion processes. |
| Admin persistence and auth | Review existing data lifecycle; preserve records, plan migration/rollback where persistence changes. Approved fail-closed auth and protected sessions, no default secrets and no private PWA cache. |
| Analytics | Client interaction, controlled server delivery, business-side stages. Avoid contact data, sensitive URLs and duplication. |
| Deployment | Keep Vercel; use preview QA/test recipients, then approved canonical domain and migration. Check configured secrets without exposing values. |

No new vendor selected. Reference REL-01–03, LEAD-01–04, SEO-02–04 and PERF-01–02.
