# Maxair Charter — website

A rebuild of [maxaircharter.com](https://www.maxaircharter.com) as a plain static site: hand-written
HTML, one stylesheet, one small JavaScript file, and locally hosted images. No build step, no
framework, no runtime dependencies.

## Running it

Any static file server works. From the repository root:

```bash
python3 -m http.server 8080
# then open http://localhost:8080/
```

The site can be deployed as-is to GitHub Pages, Netlify, Cloudflare Pages, S3, or ordinary shared
hosting — just publish the repository root.

## Structure

```
index.html                  Home
experience/                 The Experience — why private aviation, time-savings chart
ways-to-fly/                On-Demand Charter, Jet Card Membership, Aircraft Management
fleet/                      Fleet overview — all eight aircraft
fleet/phenom-300/           Embraer Phenom 300 type specifications
fleet/<tail>/               One page per aircraft (n14aq, n479ma, n419ma, n929rt,
                            n716ll, n732ac, n862lg, n330q)
careers/                    Careers and resume submission
contact/                    Booking request form and contact details
404.html                    Not-found page
assets/css/styles.css       Design system and all page styles
assets/js/site.js           Navigation, scroll reveals, photo lightbox, contact form
assets/img/                 Photography, cabin layout diagrams, logo, favicon
robots.txt, sitemap.xml     Crawling and indexing
```

Each page is a complete, self-contained HTML document. The header, footer, and call-to-action band
are duplicated across pages, so a change to the navigation or footer needs to be applied to every
page.

## Content

Copy, specifications, contact details, and the time-savings figures come from the live Maxair
Charter site. Per-aircraft details (seating, baggage capacity, Wi-Fi, minimum runway) are recorded
individually on each aircraft page, because they differ slightly between tails.

Photography was downloaded from the existing site and re-encoded for the web (large PNG photos
converted to JPEG); the cabin layout diagrams are kept as PNG for transparency.

## Contact form

`contact/` submits by opening the visitor's email client with the trip request pre-filled
(`assets/js/site.js`). This keeps the site fully static. To capture submissions server-side instead,
point the `<form>` at a form backend — for example Formspree, Netlify Forms, or a small endpoint of
your own — and remove the `data-mailto-form` attribute so the JavaScript handler stops intercepting
the submit event.

## Notes

- Colors, spacing, and type scale are defined as custom properties at the top of
  `assets/css/styles.css`.
- Animations are disabled automatically for visitors who prefer reduced motion.
- The gallery lightbox supports keyboard navigation (arrow keys and Escape).
