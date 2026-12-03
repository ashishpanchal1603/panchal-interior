# English and Gujarati strategy · D08
Phase 1 found English public routes and lang=en with partial Gujarati in chatbot and estimate labels. No public route-level switching found. Reuse reviewed terminology where appropriate.
| Option | Benefits and tradeoffs |
|---|---|
| In-page JS switch | Small initial routing effort. Shared URL complicates indexability, shareability, metadata and no-JS access. |
| /en and /gu | Symmetrical route structure. Moves existing English URLs and introduces migration risk. |
| **Existing English URLs + /gu equivalents** | Preserves current URLs, allows crawlable localized metadata, and works with server templates. Requires counterpart mapping and translation maintenance. Recommended. |

Launch /gu, /gu/contact, /gu/about and /gu equivalents of the primary service routes once full copy is reviewed. Add local and project equivalents as evidence and translation capacity allow. One typed dictionary/catalogue and route-pair mapping, source IDs stable across languages. Internal links, validation, CTA labels, alt text and metadata localize together. Language switch links to a reviewed counterpart and makes fallback visible when unavailable. No forced location redirects. Set document lang=en-IN/gu-IN as appropriate, use self-canonicals and reciprocal hreflang for existing equivalents only; include both in sitemap. Consider x-default for the English default where it fits. Use Gujarati-capable font, generous line height and tested mobile wrapping, especially buttons and amounts. Examples: “સાઇટ મુલાકાત માટે વિનંતી કરો”, “પ્રોજેક્ટનો અંદાજ મેળવો”, “હજુ નક્કી નથી / માર્ગદર્શન જોઈએ”. Native review required. [Google localized URL documentation](https://developers.google.com/search/docs/specialty/international/localized-versions)
