# Mile 1

React and Vite site, built for the root of https://mile1.co.in. Use Node 22 and npm.

## GitHub and Vercel

Use a branch. Replace the project files with the contents of this archive at the repository root. Keep your Git history and deployment settings. Delete the previous public directory before copying the new one because Vite copies every public asset into production. The previous client, partner, film and team files are no longer used.

1. Run `npm ci`.
2. Run `npm run dev` for development.
3. Run `npm run build` to generate the pre-rendered site and sitemap.
4. Run `npm run preview` to inspect the build.

Vercel should build with `npm run build` and serve `dist`. Use the preview branch to test all links before merging. The /portfolio route redirects to /work. This project uses root-relative routes and needs a web server. It does not use a GitHub Pages repository subpath.

## Restoring pricing

The pricing page is temporarily disabled, not deleted. To restore it, set `pricingEnabled` to `true` in `src/features.js` and remove the `/pricing` redirect from `vercel.json`. The original calculator, rates, FAQ, guide, navigation and SEO metadata will return on the next build/deployment.

## Editing

- src/data.js holds service simulations, portfolio entries and SEO copy.
- src/App.jsx defines pages, navigation, process and enquiry forms.
- src/interactive.jsx handles the logo, animation, gallery and workflow demos.
- src/site.css defines type, colours, responsive layouts and reduced motion.
- build.mjs adds per-page HTML, metadata, schema and sitemap. Update the base URL there and in public/robots.txt if changing domains.
- public/media contains the supplied logo, illustrative graphics and concept imagery. public/cases contains 15 web-optimised portfolio videos, ordered by category and filename number in src/data.js.

Enquiries open an email draft to hello@mile1.co.in. Visitors send it in their mail app. The site stores no submissions. Workflow data is illustrative. Review the concept imagery, demo publication rights and services before public deployment.
