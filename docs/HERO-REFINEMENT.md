# Hero refinement

## Identical cursor path

Both sites were replayed in Chrome at 1896 × 902 using the same timed CSS-pixel coordinates. The route starts in the center, visits all four quadrants, changes direction rapidly, holds still, and exits through the upper-right boundary. The diamonds in the comparison are overlays drawn from the replayed coordinates. The input is stored in [cursor-path.json](verification/hero-refinement/cursor-path.json).

The reference headline held its position while the cards changed their screen position, projected size, and inclination. Ambient movement continued during the hold. The recordings show the resulting composition. They cannot isolate the reference's ambient transforms from its pointer response or establish which algorithm it uses.

JerryCodes projects independent base depths through CSS perspective. Each panel's pointer wrapper is animated with a damped spring that preserves velocity when the input direction changes. Viewport coordinates produce horizontal and vertical movement, cross-axis yaw and pitch, roll, depth translation, and slight changes in scale. During a pause, the target gradually returns to the resting position. Ambient motion continues separately on the artwork wrapper, while scroll remains on its own layer. Ambient movement uses several independent rates and phases.

The final replay measured **14–65 CSS px** of peak pointer translation across the nine panels, compared with **10–18 CSS px** in the previous version. The title's measured position stayed fixed. Pointer translation returned to zero within the recording; the ambient layer kept moving. Touch has no pointer motion, and reduced-motion mode stays static.

## Visual passes

| Pass | Control recording | Findings and refinements |
| --- | --- | --- |
| Baseline | [Previous JerryCodes](verification/hero-refinement/baseline.mp4) and [live reference](verification/hero-refinement/reference.mp4) | The previous scene used small pointer translations with a single pitch axis missing. The dark imaging and heavier left panel pulled attention away from the center. |
| 1 | [Spring motion and refreshed artwork](verification/hero-refinement/pass-1.mp4) | Replaced the nine photographs, changed the headline to an extended face, and introduced virtual depth and velocity-preserving springs. The bright portrait and left lens study still crowded the type and wordmark over parts of the path. |
| 2 | [Spacing and settling pass](verification/hero-refinement/pass-2.mp4) | Reduced the overlap by adjusting three anchors and feathering the glass study. Increased the particle visibility and eased the return to neutral. The brightest part of the glass approached the menu during the upper-left sweep. |
| 3 | [Final replay](verification/hero-refinement/final.mp4) | Moved the portrait slightly right of the centerline so it still leads toward the heading while leaving the menu clear. Checked rapid direction changes, the stationary headline, and the return to rest. |

[Side-by-side cursor comparison](verification/hero-refinement/pointer-comparison.mp4) · [Browser results](verification/hero-refinement/browser-results.txt)

[Desktop](verification/hero-refinement/desktop.jpg) · [Tablet](verification/hero-refinement/tablet.jpg) · [Mobile](verification/hero-refinement/mobile.jpg) · [Successive refinement frames](verification/hero-refinement/refinement-passes.jpg)

The production build, type check, lint, and Chromium regression passed. The tests covered unequal panel travel, simultaneous pitch and yaw with a scale change, a stable headline during rapid movement, return to rest after a pause and viewport exit, and reverse scroll. Layout checks covered ten viewport sizes, with accessibility checks on the desktop, tablet, and mobile route samples.

## New artwork

The nine independent WebP images in `public/images/hero/refined/` use new built-in ImageGen photographs. No reference artwork was supplied to the generator. The common prompt requested physically convincing editorial photography with high dynamic range, readable forms at small sizes, and subtle silver grain. It excluded text, logos, UI, borders, and collage. The subject prompts were a spectral arc on limestone, a sunlit plaster passage, a clear sculptural glass helix, a monochrome ramp seen from above, fingertips touching an opal lens, a silhouette through sunlit fabric, a suspended ivory paper ribbon, a sphere with an amber caustic, and long shadows on a limestone plaza.
