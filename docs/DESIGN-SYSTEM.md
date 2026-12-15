# JerryCodes design system

Phase 1 brings the existing pages into one dark system. The five featured-project layouts, case study media sequences, portfolio routes, and expanded project archive keep their existing structure. The approved hero keeps its own typography, imagery, palette, and motion.

## Typography

| Candidate | Assessment |
| --- | --- |
| PP Neue Montreal | Its even texture and compact forms are effective for a restrained studio identity. The wide forms of Archivo give short project names more character at the same size. Deployment would require a Pangram Pangram web license. [Foundry specimen](https://neuemontreal.com/) · [License](https://pangrampangram.com/pages/eula) |
| PP Neue Machina | Deep ink traps and technical details are pronounced in labels such as “Immersive experiences.” That emphasis would compete with the work’s own interface typography. Deployment would require a Pangram Pangram web license. [Foundry specimen](https://pangrampangram.com/products/neue-machina-plain) · [License](https://pangrampangram.com/pages/eula) |
| Neue Haas Grotesk Display | Compact, versatile display spacing and a quiet editorial texture. A commercial web license is required. [Commercial Type catalogue](https://commercialtype.com/catalog) · [Neue Haas Grotesk in use](https://www.typewolf.com/neue-haas-grotesk) |
| Space Grotesk | Its angular details read clearly in small text and in editorial design. Its mono-derived details give project titles a more conspicuously technical voice. [Foundry and OFL licence](https://floriankarsten.github.io/space-grotesk/) · [Typewolf examples](https://www.typewolf.com/space-grotesk) |
| Archivo Expanded | Selected at moderate width for breadth in short names and a controlled measure on long ones. The full-width master was evaluated for display and the intermediate setting leaves more room for long headings and mobile labels. [Omnibus-Type specimen](https://www.omnibus-type.com/fonts/archivo/) · [Source and OFL licence](https://github.com/Omnibus-Type/Archivo) |

Switzer was a secondary reference for economical interface rhythm. Manrope was selected for open counters, distinct numerals and legibility at form sizes. [Fontshare specimen](https://www.fontshare.com/fonts/switzer) · [Manrope source](https://github.com/sharanda/manrope) · [Google Fonts specimen](https://fonts.google.com/specimen/Manrope).

- **Display** uses the locally hosted Latin variable Archivo WOFF2, with the width axis set to 110 for headings, 105 for the internal wordmark, and the normal width for archive links. Headings use weight 810, normal kerning, −0.035em tracking, and 0.94–1.05 leading. Balancing lets the lines break with the available width. The hero’s existing files are independent.
- **Reading and UI** use locally hosted Latin variable Manrope under SIL OFL. Body leading is 1.6, with a maximum of 65ch for prose. Standfirsts use 1.5 leading. Action links use weight 700 with a minimum 44 px target.
- Page titles use a bounded 3–7.2 rem scale, section titles 2.45–5.6 rem, and ordinary project titles 2.1–4.9 rem. IRIS uses a larger scale on the homepage where its lettering balances the optical image. Case titles share the page scale.

## Colour

| Role | Value | Use |
| --- | --- | --- |
| Primary ground | `#101010` | Main pages, archive, forms and work |
| Secondary ground | `#181818` | Studio, adjacent work scenes, menu and footer |
| Primary text | `#F2F0EB` | Headlines, active links and visible focus outlines |
| Secondary text | `#A0A09C` | Supporting copy and image captions |
| Field and scrollbar lines | `#747471` | Form boundaries and scrollbar thumb |

Text selection uses primary text as the highlight and the primary ground as ink outside the hero. The palette leaves project screenshots at their source colours. Earth uses a uniform neutral veil to retain contrast across the scroll dissolve.

## Spacing and media

The shared horizontal frame uses a 4.5vw gutter bounded by 1 rem and 6.5 rem, with a 102 rem maximum inner width. Page sections use a bounded 3–7 rem rhythm and use a separate, smaller gap between related type and media. The 404 and status surfaces size to their content. Services uses two-column link-and-description rows on wide screens and puts the description directly below its link at mobile widths.

Project imagery uses square edges. Keep the whole frame when a screenshot is evidence of interface content. Keep the established focal points for cropped exhibition images and wide case covers. Source colours, detail views, and mobile screenshots carry the project contrast. No common colour filter or rounding is applied.

## Interactions

Links develop a fine underline over 190 ms from the label’s leading edge. Prominent text actions carry a short resting stroke, and project titles show the line on hover or focus. Directional marks are reserved for outbound links, back links and form submission, where their movement follows the action. Keyboard focus has a 2 px outline. Reduced motion removes underline and arrow transitions. Form controls retain native input behavior and a clearly visible field boundary.

The homepage no longer includes Optical Type or Process. The Studio keeps its existing process notes. Services leads directly to its five existing detail routes, and the case studies retain their real media.

## Review

Before-and-after captures use the same browser viewport and reduced-motion settings. The screenshots cover the homepage exhibition, approved hero, Work, Services, Studio, contact and an existing case study. [Screenshot directory](verification/identity/)

Each comparison pairs the previous site on the left with Phase 1 on the right, in this order. Selected Work, Work archive, Services, Studio, IRIS case study and Contact.

- [1920 × 1080](verification/identity/compare-1920.jpg)
- [1440 × 900](verification/identity/compare-1440.jpg)
- [1366 × 768](verification/identity/compare-1366.jpg)
- [768 × 1024](verification/identity/compare-768.jpg)
- [390 × 844](verification/identity/compare-390.jpg)

The approved hero’s reduced-motion before-and-after captures were pixel-identical at all five reviewed sizes. The mobile footer wordmark was resized based on its container after the first pass showed clipping.
