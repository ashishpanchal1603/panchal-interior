# Colour tokens · COLOR-01
Proposed pairings calculated from opaque sRGB values. Target normal text ≥4.5:1, large text ≥3:1 and essential UI boundaries ≥3:1 against adjacent background. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
| Token | Hex | Use | Pair | Ratio |
|---|---|---|---|---|
| brand | #544235 | Walnut identity | page | 8.74:1 |
| secondary | #E4D9C9 | Sand secondary fill | text | 11.27:1 |
| accent | #A18456 | Bronze material marker | page | 3.24:1 |
| page | #F8F5EF | Ivory canvas | text | 14.43:1 |
| section | #E4D9C9 | Alternate section fill | text | 11.27:1 |
| surface | #FFFFFF | Form controls | text | 15.70:1 |
| elevated | #FFFCF7 | Drawer and menu | text | 15.34:1 |
| text | #242321 | Primary content | page | 14.43:1 |
| secondaryText | #544235 | Secondary content | section | 6.83:1 |
| muted | #665A50 | Captions and metadata | page | 6.14:1 |
| border | #867669 | Control boundary | surface | 4.37:1 |
| divider | #D4C7B8 | Decorative divider | page | 1.52:1 |
| button | #544235 | Primary fill | darkText | 8.74:1 |
| hover | #3E3027 | Primary hover and pressed fill | darkText | 11.65:1 |
| outline | #544235 | Secondary action stroke and text | page | 8.74:1 |
| focus | #69502F | Outer ring on light surface | page | 6.92:1 |
| success | #24533C | Receipt status icon/text | surface | 8.83:1 |
| warning | #6D4A14 | Caution icon/text | surface | 7.95:1 |
| error | #912E28 | Field/error text | surface | 8.00:1 |
| disabled | #75685D | Disabled text on sand | section | 3.87:1 |
| overlay | #242321 | Image overlay base, optional opacity | darkText | 14.43:1 |
| dark | #242321 | Dark process section | darkText | 14.43:1 |
| darkText | #F8F5EF | Text/focus ring on dark | dark | 14.43:1 |

Use bronze and divider for decoration, never as the only state signal or default text. Disabled is semantically disabled; provide explanation in active text where needed. Dark surfaces use ivory focus ring with offset. On photos prefer opaque caption surfaces, or test actual darkest/lightest crops rather than relying on the listed opaque overlay ratio. Status text includes words and optional icon. Proposed CSS mapping: --color-page, --color-brand, --color-text and analogous kebab-case names; Tailwind theme aliases bg-page, bg-brand, text-ink, border-control, ring-focus. No implementation. Alternate all-charcoal CTAs offer stronger contrast but less warmth. Approve exact states after rendered contrast checks.
