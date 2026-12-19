# HomeRole Interior — Premium Residential Interior Design Website

A modern, fast, static, and responsive website built for **HomeRole Interior**, a home interior design business based in **Sohna, Gurugram, Haryana, India**.

Inspired by modern interior design customer experiences like HomeLane, with a distinct, original visual identity:
- **Forest green:** `#263D30`
- **Dark green:** `#192B21`
- **Warm cream:** `#F5F1E9`
- **Soft ivory:** `#FFFDF9`
- **Muted gold:** `#B59465`
- **Typography:** Playfair Display (editorial headings) & DM Sans (body and navigation)

---

## Features

- **Top Announcement Bar:** Contextual notification with smooth-scrolling call to action.
- **Sticky Responsive Navigation:** Accessible 1-row header contract with mobile slide drawer.
- **Two-Column Hero Section:** Editorial typography and bespoke modern Indian apartment living room visual.
- **Benefits Strip:** 4 core tenets (Personalised Designs, Thoughtful Space Planning, Smart Storage Solutions, Customer-Focused Approach).
- **8 Dedicated Interior Services:** Modular Kitchens, Living Rooms, Bedrooms, Wardrobes, Dining & Foyer, Complete Interiors, False Ceilings & Lighting, and Space Planning.
- **Interactive Budget Estimator:** Client-side calculation based on property type, square footage, finish level (Essential, Contemporary, Premium), and scope, with Indian Rupee (`₹`) numbering conventions.
- **Design Inspiration Gallery:** Responsive photo gallery with real-time category filtering and full-size modal lightbox.
- **How It Works:** 4-step workflow explaining the design and handover journey.
- **Accessible FAQs:** Accordion with keyboard, mouse, and touch support.
- **WhatsApp Consultation Form:** Validates Indian 10-digit mobile numbers and prepares formatted WhatsApp inquiries.
- **Floating WhatsApp Button:** Accessible, mobile-friendly direct contact button.
- **SEO & Schema.org:** Pre-configured with meta tags, OpenGraph cards, Twitter cards, `robots.txt`, `sitemap.xml`, and JSON-LD `HomeAndConstructionBusiness` structured data.

---

## Project Structure

```
├── public/
│   ├── .htaccess            # Hostinger (LiteSpeed/Apache) caching, HTTPS & SPA routing
│   ├── images/              # High-resolution interior photographs
│   ├── favicon.svg          # Architectural brand icon
│   ├── robots.txt           # Search engine directives
│   └── sitemap.xml          # XML sitemap for SEO
├── src/
│   ├── assets/images/       # Source generated interior photography assets
│   ├── components/
│   │   ├── AnnouncementBar.tsx
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Benefits.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── Gallery.tsx
│   │   ├── Process.tsx
│   │   ├── BudgetEstimator.tsx
│   │   ├── WhyHomeRole.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   ├── ContactForm.tsx
│   │   ├── SocialLinks.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   ├── data/
│   │   ├── siteConfig.ts     # Single source of truth for business details, WhatsApp & socials
│   │   ├── budgetConfig.ts   # Configurable rates & sq.ft formulas
│   │   ├── services.ts       # 8 interior design services data
│   │   ├── gallery.ts        # Categorized gallery inspiration data
│   │   └── faqData.ts        # Comprehensive FAQ content
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Business Owner Configuration Checklist

All editable business details live in one file:
`src/data/siteConfig.ts`

1. **WhatsApp Business Number:** Currently configured to `+91 9319929894` (`919319929894`).
2. **Social Links:** Instagram, both Facebook pages, and YouTube are pre-configured in `socialLinks`.
3. **Email & Location:** Update `emailPlaceholder` or `location` details anytime.
4. **Budget Estimator Rates (Optional):** In `src/data/budgetConfig.ts`, adjust per-sq.ft rate ranges for Essential, Contemporary, or Premium tiers.
5. **Domain SEO Files:** Once your live domain is connected, replace `https://homeroleinterior.com` in `public/robots.txt`, `public/sitemap.xml`, and OG image URLs in `index.html` with your actual domain.

---

## Local Development Setup

Prerequisites: Node.js (v18+) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Deploy on Hostinger

This website builds into a pure static bundle in the `dist/` folder with **no backend, database, or environment variables required**.

### Option 1: Hostinger Shared Hosting (`public_html` Upload) — Recommended

1. **Build the site locally:**
   ```bash
   npm install
   npm run build
   ```
2. **Prepare the upload zip:**
   Open the `dist/` folder and make sure **hidden files** are visible so `.htaccess` is included. Select **everything inside `dist/`** (not the `dist` folder itself):
   - `index.html`
   - `.htaccess`
   - `assets/`
   - `images/`
   - `favicon.svg`
   - `robots.txt`
   - `sitemap.xml`
   Compress those items into a single `.zip` file (e.g. `homerole-site.zip`).
3. **Upload in Hostinger hPanel:**
   - Go to **Websites** → select your domain → **File Manager**.
   - Open the **`public_html`** folder (delete Hostinger's default `default.php` if present).
   - Click **Upload** and upload `homerole-site.zip`.
   - Right-click the zip → **Extract** directly into `public_html`.
   - Delete the uploaded `.zip` file after extracting.
4. **Enable SSL (HTTPS):**
   - In hPanel, go to **Security → SSL** and make sure **Free SSL** is active.
   - The included `.htaccess` automatically handles HTTPS redirection, gzip compression, browser caching, and clean routing.

### Option 2: Hostinger Git / Web App Hosting (Auto-Deploy from GitHub)

1. Push this project to a GitHub repository.
2. In Hostinger hPanel, connect your GitHub repository with:
   - **Framework / Preset:** `Vite` (or static React app)
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy and verify your live domain.

### Also Works on Vercel / Netlify

Because `dist/` is a standard Vite static build, you can also import the GitHub repository into Vercel or Netlify using `npm run build` and output directory `dist`.

