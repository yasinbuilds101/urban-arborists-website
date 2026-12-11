URBAN ARBORISTS — WEBSITE
==========================================================================

A complete, ready-to-deploy static website for Urban Arborists
(Auckland tree care), rebuilt as a conversion-focused lead generation site.

WHAT'S IN THIS PACKAGE
--------------------------------------------------------------------------
index.html                     Homepage (art-directed, lead-gen focused)
services.html                  All services overview
tree-pruning-auckland.html     12 individual service pages
tree-removals-auckland.html      (each targeting its own local search term)
hedge-trimming-auckland.html
site-clearance-auckland.html
stump-grinding-auckland.html
view-restoration-auckland.html
bamboo-removal-auckland.html
wood-chipping-and-mulching-auckland.html
tree-bracing-auckland.html
tree-installations-auckland.html
tree-assessment-and-treatment-auckland.html
arborists-for-construction-auckland.html
about.html                     About the crew + Take a Tree, Give a Tree
gallery.html                   Project gallery (real company photos)
contact.html                   Contact details + free quote form
robots.txt / sitemap.xml       SEO files
favicon.ico + favicon PNGs     Browser / mobile icons
assets/
  css/styles.css               One stylesheet (design system)
  js/main.js                   One small script (nav, reveals, form)
  img/                         All photography + the original logo
  fonts/                       Gambetta + Switzer, self-hosted
                                (ITF Free Font License — see files in folder)

DEPLOYMENT (any static host)
--------------------------------------------------------------------------
1. Extract this ZIP.
2. Upload EVERYTHING in the website/ folder to your web root
   (public_html on cPanel, or drag the folder into Netlify /
   Cloudflare Pages / GitHub Pages).
3. Point your domain (www.urbanarborists.co.nz) at the host.
4. Open the site — everything works with no build step.

Useful notes for cPanel users: a .htaccess file is included with
sensible caching headers and a custom 404 page redirect.

SEO checklist already handled
--------------------------------------------------------------------------
- Unique titles + meta descriptions on every page
- Local keywords (e.g. "tree pruning Auckland") used naturally
- One h1 per page, clean heading hierarchy, descriptive alt text
- Open Graph + Twitter cards (assets/img/og-image.jpg)
- robots.txt + sitemap.xml (absolute URLs use www.urbanarborists.co.nz)
- LocalBusiness structured data (verified company details only)
- Internal links between all services, gallery and contact pages

THE CONTACT FORM (important)
--------------------------------------------------------------------------
The quote form on contact.html does NOT send by itself — there is no
backend, no data is stored, and nothing is faked. Submitting opens the
visitor's email app with their details pre-filled and addressed to
office@urbanarborists.co.nz. This works today, with zero setup.

To collect enquiries without the visitor's email app instead, connect
the form (id="quote-form" in contact.html) to any form service and
replace the submit handler in assets/js/main.js — for example:

- Formspree / Basin: set the form's action to your endpoint and
  remove the JavaScript submit handler.
- Netlify Forms: add  netlify  to the <form> tag and delete the
  JS submit handler.
- reCAPTCHA is recommended once live, per your provider's docs.

Everything else on the site (phone tel: links, email links) works
out of the box.

BRAND ASSETS
--------------------------------------------------------------------------
- assets/img/logo-white.png is the company's original logo (high-res,
  transparent). It is designed for dark backgrounds (header/footer).
- All photography is the company's own (extracted from the original
  site gallery) — no stock imagery is used anywhere.
- Typefaces: Gambetta + Switzer, self-hosted under the ITF Free Font
  License (commercial use allowed; license files included).

© 2026 Urban Arborists. All content reflects genuine, verified company
information (reviews, credentials, stats and contact details taken from
the company's own website).
