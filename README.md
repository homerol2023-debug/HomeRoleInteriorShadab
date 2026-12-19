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
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   ├── data/
│   │   ├── siteConfig.ts     # Single source of truth for business details & WhatsApp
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

Before going live, please review the single configuration file:
👉 `src/data/siteConfig.ts`

1. **WhatsApp Business Number:**
   Replace `"REPLACE_WITH_YOUR_NUMBER"` with your actual WhatsApp phone number including country code without `+` or spaces (e.g. `"919876543210"`).
2. **Email & Phone:**
   If you have a dedicated business email or office landline, update `emailPlaceholder`.
3. **Rates & Pricing Assumptions (Optional):**
   In `src/data/budgetConfig.ts`, adjust the per-sq.ft rate ranges for Essential, Contemporary, or Premium tiers if your actual studio quotes differ.

---

## Local Development Setup

Prerequisites: Node.js (v18+) and npm.

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Build & Vercel Deployment

The project is a standard Vite single-page application with zero server-side dependencies. It builds to the static `dist/` directory.

### Step 1: Test Build Locally
```bash
npm run build
npm run preview
```
Ensure the build succeeds with zero errors and the static files are generated in `dist/`.

### Step 2: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit of HomeRole Interior website"
git branch -M main
git remote add origin https://github.com/<your-username>/homerole-interior.git
git push -u origin main
```

### Step 3: Deploy to Vercel
1. Log into your [Vercel](https://vercel.com/) account.
2. Click **"Add New..."** > **"Project"**.
3. Import your `homerole-interior` GitHub repository.
4. Vercel automatically detects Vite:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Click **"Deploy"**.
6. Once deployed, test your live production URL.
7. Optional: In Vercel Project Settings > **Domains**, add your custom domain (e.g., `homeroleinterior.com`).
