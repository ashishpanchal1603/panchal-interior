# UI/UX specification
Warm Architectural Premium is approved for exploration. The external Master Handoff remains the approved substitute for the missing repository master. Phase 1 is evidence, and Phase 2 page additions and technical recommendations remain provisional. The previews are standalone documentation.

Make the first viewport answer business, region and next step. Follow with three project types, proof, the six-stage process, career evidence and enquiry. Use one H1, content in reading order, semantic breadcrumbs and ordinary links. Preserve portfolio, product/blog routes, calculators, estimator, quote and operational workflows.

## MOTION-01 · proposed
Use 120ms ease-out for action feedback, 160ms for menu/accordion appearance, 180–220ms ease-out for modal/drawer and gallery crossfade. Avoid entrance-dependent visibility. Animate opacity/color or bounded transforms; reserve dimensions. Reduced motion removes transforms, smooth scroll and nonessential transitions. Use instant feedback for loading/errors. Alternative: instant transitions everywhere; lowest overhead, less continuity. Phase 4 acceptance: no content depends on animations and reduced motion works.

## PERF-01 · proposed
Use one meaningful hero, separately cropped mobile art direction if approved, explicit intrinsic sizes and responsive sizes. Prioritize the actual above-fold LCP asset only, lazy-load below-fold photos, avoid autoplay and JS carousels. Server-render content, use client components for genuine interactions only. Targets LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; validate lab and field separately. Alternative video-led design adds media cost and depends on assets. Moderate implementation effort with photo crops and browser QA, pending owner approval. Evidence PERF-01–02 and D12.
