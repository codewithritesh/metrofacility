# Metro Facility Management — Website

Website for **Metro Facility Management, Nagpur**: pest control, security, housekeeping, and manpower & staffing services.

**Live preview:** https://melodious-nasturtium-2bbfcf.netlify.app
**Production domain (after launch):** https://www.metrofacility.in

## Features

- Premium dark design in Metro brand blue, with a vector (SVG) logo
- Home page background video (small file on phones, HD on larger screens)
- Pest control as the main focus: a dedicated home section and a service page with 6 treatments
- Pages for each service, plus About, Clients, Careers, Contact, Privacy Policy and Terms
- **Metro Bot**: a small guide robot that gives a tip on every page and opens a quick menu
- Netlify Forms: an enquiry form and a job application form (with resume upload)
- WhatsApp and call buttons, and a quick-contact bar on mobile
- SEO: sitemap, structured data (LocalBusiness, Service, FAQ, Breadcrumb), Open Graph image
- Security headers, plus 301 redirects from the old `.aspx` URLs

## Tech stack

- [Astro 5](https://astro.build) (static output)
- [Tailwind CSS v4](https://tailwindcss.com)
- GSAP + ScrollTrigger and Lenis for animations
- Hosted on Netlify (Netlify Forms for submissions)

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build

```bash
# Production (uses https://www.metrofacility.in)
npm run build

# Staging preview on Netlify
SITE_URL=https://melodious-nasturtium-2bbfcf.netlify.app npm run build
```

The build output goes to `dist/`. To deploy it, drag the `dist` folder (or a zip of it) into Netlify.

## Project structure

```
src/
  components/   Header, Footer, EnquiryForm, MetroBot, PageHero, Icon, LegalPage
  data/site.ts  All content: contact details, services, clients, FAQs, jobs, photos
  layouts/      Base layout (SEO tags, structured data)
  pages/        Home, about, services/[slug], clients, careers, contact, legal pages, sitemap
  scripts/      Animations, hero video, form validation
  styles/       Design tokens and shared styles
public/
  _headers      Security headers (remove the noindex line on launch day)
  _redirects    Old URL redirects
  img/          Logo, client logos, certificates, OG image
```

To edit text, phone numbers, services or photos, change `src/data/site.ts`.

## Before launch

See [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md).

## Credits

Stock photos and video come from [Unsplash](https://unsplash.com) and [Pexels](https://pexels.com) (free licences). Built by Ritesh Wakde.
