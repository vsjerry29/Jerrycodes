# JerryCodes editorial redesign

## Direction

The approved hero and its overlay remain as supplied. The redesign starts at Selected Work with lavender paper, alternating projection widths, and a clipped image edge. The archive uses an editorial list of all ten projects. Case pages lead with a project statement and its source website, followed by desktop and mobile captures and recordings where available.

The studio spread pairs a dark photographic study of optical glass with a concise description of how JerryCodes works. The capabilities index coordinates live project previews with pointer and keyboard input, and uses native disclosures on smaller screens. Contact and the footer share a dark surface and large typography. The service index adds a destination that previously returned 404. The existing Digital Platforms URL redirects to Custom Web Applications.

GSAP masks images as they enter the work sequence and gives the internal page headings a short route transition. Reduced-motion mode presents the resting states. No new WebGL runtime was needed for these treatments.

## Browser review

The pre-change audit covered the home, work, project, studio, service, contact and privacy routes, plus the 404. The live portfolio confirmed all ten titles, descriptions, and original URLs. Every destination was reopened and captured. The published project images and four recordings come from actual sites. The two education and wellness sites Auro Perfect Vision and Patel Public School supplied rendered pages with a 403 HTTP status during browser capture, so their existing URLs and genuine captures were retained.

Three rendering passes reviewed section rhythm, responsive type, legibility, and interaction. The second added expandable examples on touch screens and regrouped the inquiry fields. The third moved the service preview alongside the first row, tightened the missing-page layout, and refined the mobile archive title break.

- [Desktop home](verification/editorial/1440x900.jpg), [laptop home](verification/editorial/1366x768.jpg), [tablet home](verification/editorial/768x1024.jpg), and [mobile home](verification/editorial/390x844.jpg)
- [Work archive](verification/editorial/1440-work.jpg), [example project](verification/editorial/1440-work-auroville.jpg), [studio](verification/editorial/1440-studio.jpg), [services](verification/editorial/1440-services.jpg), and [contact](verification/editorial/1440-contact.jpg)
- [Selected Work below the hero](verification/editorial/desktop-selected-work.jpg) and [expanded service preview on mobile](verification/editorial/mobile-service-index.jpg)
- [Homepage walkthrough](verification/editorial/studio-walkthrough.mp4) and [browser regression output](verification/editorial/browser-results.txt)

The production build, ESLint, and TypeScript passed. The browser run covered ten viewport sizes and opened all 22 page states across desktop, laptop, tablet and mobile. It checked accessibility, keyboard and touch navigation, the approved hero's pointer behavior, service previews and the legacy service redirect, project media, and enquiry validation without delivery credentials.

## Original artwork and deployment

The studio photograph is `public/studio/optical-bench.webp`. Built-in ImageGen created a single editorial photograph of a dark optical bench, ridged glass and lilac paper, with a controlled white beam, visible material grain and a restrained spectral highlight. The prompt excluded lettering, logos and interfaces. No project screenshot or reference design was generated or supplied as input.

The enquiry form retains validation and its existing provider integration. Production email delivery still requires the Resend sender and Upstash credentials documented in [deployment setup](DEPLOYMENT.md).
