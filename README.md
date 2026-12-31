# Prerna Foundation

Static Next.js website source prepared for Hostinger Shared Hosting.

## Build and upload

1. Run `npm ci`.
2. Run `npm run build`.
3. Upload the contents of `dist/` into the domain's `public_html/` directory using Hostinger File Manager or FTP.

The export contains static HTML, CSS, JavaScript, assets, `sitemap.xml`, `robots.txt`, and a 404 page. Hostinger does not need to run Node.js after upload.

## Forms and payments

Contact enquiries open the visitor's email app and are addressed to `foundn.prerana@gmail.com`.

The donation page keeps the existing amount field, purpose options, donation details, and bank transfer information. The previous Razorpay flow required a server to create an order with `RAZORPAY_KEY_SECRET` and verify the returned signature. Those operations cannot be done safely in a static browser-only site. No Razorpay hosted Payment Link was present in this project, so the online payment button is disabled in the static build. Bank transfer information remains visible.

## Content scope

Project descriptions, impact figures, program stories, and images available in the checked-out source are included in the static export. Content that existed only in a live MongoDB database was not available in this workspace and could not be included.
