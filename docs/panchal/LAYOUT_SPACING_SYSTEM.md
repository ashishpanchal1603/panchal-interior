# Layout and spacing · GRID-01
| Width class | Grid/gutter | Side padding | Vertical section |
|---|---|---|---|
| 320–767 | 4 cols / 12–16px | 16px, 20px from 390 | 44–56px |
| 768–1023 | 8 cols / 20px | 28px | 64–72px |
| 1024–1439 | 12 cols / 24px | 36–48px | 72–88px |
| 1440–2560 | 12 cols / 28–32px | 56px before max cap | 88–104px |

Max marketing content 1440px; gallery 1600px; prose 60–68ch; editorial spread bleeds image only within allocated viewport. Contact 1120px with 7:5 columns at desktop. Estimator 1360px with approximate 64:36 split; admin quote builder up to 1600px; shared estimate 1240px; operational shell 1680px. Use minmax(0, 1fr), flex-wrap and content-driven min sizes; long values wrap or scroll only inside intentional tables.
Spacing tokens 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 88, 104. Radii 0 image edges, 4 control, 8 cards, 12 drawer; 1px borders, 2px focus. Shadow levels none, soft 0 3px 16px rgba(36,35,33,.08), overlay 0 16px 48px rgba(36,35,33,.18). Layers base 0, sticky summary 10, header 20, dropdown 25, mobile contact 30, scrim 40/dialog 50, toast 60; local stacking contexts audited. Alternative single max-width reduces work but crowds line-item tools. QA across responsive matrix, native text and long samples.
