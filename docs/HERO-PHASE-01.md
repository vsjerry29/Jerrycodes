# Hero phase verification

**Scope.** The homepage header and hero were rebuilt. The Work section and all sections and destinations below it are outside this phase.

## Reference inspection

Chrome rendered the live reference at 1900 × 908, 768 × 1024, and 390 × 844. The desktop observation stayed on the running scene for more than 15 seconds before pointer checks near the center and opposite corners, a slow scroll down, and reverse scroll. The supplied 16.75-second recording and annotated screenshots provided more samples of the ambient motion.

The live desktop reference used Clash Display 850 at 98 px, with a 90.16 px line height. The measured heading element was about 542 px wide in that browser state. At 768 and 390 px the measured font sizes were 53.76 and 44 px. The requested JerryCodes desktop dimensions are larger than the live heading measured in this state.

The reference keeps the heading still as the image sizes and angles change. Pointer testing showed small shifts alongside its continuous ambient motion. JerryCodes implements independent pointer and ambient layers so those effects can coexist without changing the heading position. The scene remains in normal document flow, then clears on a reversible scroll timeline while Work enters.

## Refinements and verification

1. The first Chrome pass measured a 780 px headline and showed a wrapped tablet contact label, so the type was narrowed optically and the control was given more inline room. Lower panels gained local edge masks.
2. The next pass checked the surrounding negative space, then nudged the glass portrait away from the type, set the requested two-line desktop copy explicitly, and softened the last part of the fade into the existing Work ground. The 390 px view kept seven individually positioned images with the full text.

At 1900 × 908, the first line measures **694.3 px** wide at **117.42 px / 900**, with visible ink starting at **259 px** in the captured screenshot. The menu center was reported at **949.99 px**. This places the visible heading about six pixels above the brief's approximate target. The two flanking portrait studies and off-center lower row are deliberate differences from the reference layout. The JerryCodes photo palette uses amber, olive, steel, and neutral charcoal.

## Captures

- [Desktop](verification/hero-phase/1900-initial.jpg), [tablet](verification/hero-phase/768-initial.jpg), and [mobile](verification/hero-phase/390-initial.jpg)
- [Hero motion recording](verification/hero-phase/hero-motion.mp4)
- Desktop comparisons, reference at left and JerryCodes at right — [initial](verification/hero-phase/compare-1900-initial.jpg), [1.5 seconds](verification/hero-phase/compare-1900-1.5.jpg), [3 seconds](verification/hero-phase/compare-1900-3.jpg), [center pointer](verification/hero-phase/compare-1900-center.jpg), [upper-left pointer](verification/hero-phase/compare-1900-upper-left.jpg), [lower-right pointer](verification/hero-phase/compare-1900-lower-right.jpg), [scroll start](verification/hero-phase/compare-1900-scroll-start.jpg), [scroll end](verification/hero-phase/compare-1900-scroll-end.jpg), and [reverse scroll](verification/hero-phase/compare-1900-reversed.jpg)
- Responsive comparisons — [768 px](verification/hero-phase/compare-768-initial.jpg) and [390 px](verification/hero-phase/compare-390-initial.jpg)
- [Rendered dimensions](verification/hero-phase/metrics.txt) and [regression results](verification/hero-phase/regression.txt)

## Original image prompts

Each of the following subjects was generated in a separate built-in ImageGen request from a text prompt, with no reference image supplied. The shared brief was for an independent cinematic editorial production photograph with physically convincing subjects, readable high contrast, analog silver grain, a near-black ground, and restrained photographic grading. The brief excluded text, logos, interfaces, watermarks, borders, vignette framing, split panels, and collages. The final WebP assets are in `public/images/hero/`.

| Asset | Subject prompt |
| --- | --- |
| `optics.webp` | Horizontal view of rings in a black anodized optical assembly with amber light slicing across its edge in an unlit workshop. The light emerges from the right of the assembly. |
| `shaft.webp` | Narrow brutalist lift shaft seen from above with a small silhouetted maintenance technician, alternating pale concrete and shadow, and a deep-amber practical light. |
| `fluted.webp` | Upright translucent fluted-glass cylinder in a museum setting, with cream and green light refracted through its curved profile against dark charcoal. |
| `ramps.webp` | High-angle photograph of angular ramps in a concrete observatory, a single dark coat on the upper level, and hard geometric shadows in silver gray. |
| `brass.webp` | Macro photograph of rubbed brass fasteners and a specular line across overlapping brushed aluminum with deep black edges. |
| `acetate.webp` | Anonymous silhouette seen from behind among hanging scratched acetate in a dark industrial test room, with a vertical slit of cool white light. |
| `lens.webp` | Single hand adjusting an old cinema lens along the edge of projected daylight, with backlit mechanical details in muted olive. |
| `torus.webp` | Low obsidian torus in a quarry-like room, with diffuse amber light grazing the curved basalt and deep forest-black shadows. |
| `seawall.webp` | Windblown distant figures crossing a seawall at dusk, in a steel-gray sky and directionally lit sea mist against a diagonal shore. |
