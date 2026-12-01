# Mirai Power Packs Private Limited — Website

A responsive React + Vite company website with four navigation tabs:
- Home
- About Us
- Products
- Contact Us

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production-ready site is generated in `dist/`.

## Important: update company details before publishing
Open `src/main.jsx` and edit the `COMPANY` object near the top:
- `phone`: replace the sample phone number.
- `email`: replace with the official monitored business email.
- `productUrl`: replace `https://example.com` with the separate product catalogue website.
- `location` and `mapUrl`: verify the official registered/operating address and map location.

The contact form currently opens the visitor's default email application using a `mailto:` link. It does not store enquiries on a server. For a production enquiry workflow, connect a form backend or service (for example, Formspree, Web3Forms, or your own API).

## Content verification
The company description and product categories are starter copy based on the supplied brief. Confirm all claims before publishing. In particular, retain LFP/NMC categories only if these are actually offered by the company. Do not publish unverified certifications, capacity claims, safety claims, factory details, customer logos or performance figures.

## Images
The template uses remote Unsplash image URLs. Replace them with company-owned product, team, factory and facility photographs before launch. Ensure you have rights to use all images.

## Deployment
This is a standard Vite static site and can be deployed to Vercel, Netlify, Cloudflare Pages, GitHub Pages (with base-path configuration if deployed to a project subpath), or any static hosting provider.
