# JerryCodes verification

The comparisons show the reference at left and JerryCodes at right. The audit compares presentation density, scale changes, composition, and the legibility of each scroll scene. The brief calls for an independently composed site, so pixel and coordinate alignment are not acceptance targets.

| Area | Captures | Review |
| --- | --- | --- |
| Hero | [Comparison](verification/compare-hero.jpg) | Distinct left-aligned identity and a continuous generated aluminum sculpture in independently moving planes. Verified the portrait crop and font fit. |
| Work | [Comparison](verification/compare-work.jpg) | Oversized type passes into one image-led project at a time. Widened tablet captions after spotting a split word. All ten project destinations include genuine desktop, interior, and mobile captures. |
| Studio | [Comparison](verification/compare-studio.jpg) | Split editorial spread with native working-principles disclosures. No third-party client marks or assumed client relationships. |
| Services | [Comparison](verification/compare-services.jpg) and [intermediate position](verification/services-1.jpg) | Four real image planes use CSS perspective. Forward, intermediate, and backward scroll states were checked. The projection is clipped before it reaches the service links. Narrow screens use tilted image panels in document order. |
| Process | [Comparison](verification/compare-process.jpg) | Five sticky process panels release before the contact section. Reduced-motion mode displays the panels in order without overlap. |
| Contact | [Comparison](verification/compare-contact.jpg) | Four labelled fields, pending state, server validation, and an email alternative. Missing provider configuration reports unavailability. |
| Footer | [Comparison](verification/compare-footer.jpg) | Home, privacy, email, LinkedIn, and GitHub destinations. |

## Deliverables

- [Desktop 1440 × 900](verification/1440x900.jpg), [tablet 768 × 1024](verification/768x1024.jpg), and [mobile 390 × 844](verification/390x844.jpg).
- [Controlled scroll recording](verification/jerrycodes-scroll.mp4).
- [Reference measurements](reference/computed.json) and timestamped frames in `reference/recording`.
- [Browser test results](verification/browser-results.txt) and [local performance measurements](verification/performance.txt).
- [Deployment and configuration](DEPLOYMENT.md).

## Local results

The production build, TypeScript check, and ESLint passed. Chromium checks passed at ten viewport sizes, with automated WCAG A/AA checks across the homepage, work archive, a representative project route, studio, contact, privacy, and the four service pages at desktop, tablet, and mobile widths. Keyboard focus, menu dismissal, forward and reverse service rotation, all ten project routes and images, and unconfigured-form handling passed.

The local throttled 390 px run recorded approximately 1.8 seconds for Largest Contentful Paint and zero observed Cumulative Layout Shift. These measurements describe a local Chrome test at 4× CPU slowdown, 100 ms latency, and 5 Mbps download. They are not field measurements.

## Deployment verification

The live inbox path requires a verified Resend sender, a Resend API key, Upstash credentials, and an actual receipt test. The deployed domain is also needed for public canonical metadata and sitemap entries. Credentials were unavailable during local testing.

Auro Perfect Vision and Patel Public School sent HTTP 403 while rendering normal site content in the capture browser. Their captures use the rendered site and their portfolio links remain the original URLs.
