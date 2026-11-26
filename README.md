# Mangala Tech Studio — Production Website

> **"From Simple to Studio."**  
> AI-assisted product photography service built for Indian e-commerce sellers across Amazon, Flipkart, Meesho, and Instagram.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **React Three Fiber (Three.js)**, **Framer Motion**, and **react-hook-form + Zod**.

---

## 1. Quick Start & Local Setup

```bash
# Clone the repository
git clone https://github.com/roshan773/Mangal-Tech-Studio.git
cd Mangal-Tech-Studio

# Install dependencies
npm install

# Run the local development server
npm run dev

# Open http://localhost:3000 in your browser
```

---

## 2. Environment Variables & Security

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable Name | Required | Description |
| :--- | :--- | :--- |
| `WEB3FORMS_ACCESS_KEY` | Yes | Private API access key for forwarding project orders to your inbox. |

### 🔒 Strict Security Guarantee
- `WEB3FORMS_ACCESS_KEY` is **never prefixed with `NEXT_PUBLIC_`**.
- The key is **only read server-side** inside the Route Handler: `app/api/contact/route.ts`.
- It **never appears** in browser JavaScript bundles, client network payloads, or HTML source code.
- If you ever commit or expose an access key publicly, generate a new one at [Web3Forms](https://web3forms.com/) and rotate it immediately in your Vercel Project Settings.

---

## 3. How to Update Content (Zero Component Editing Required)

All website content, plans, prices, FAQs, and portfolio projects live in the `/content` directory so you can update them without touching React components:

- **Site Information & Contact Details:**  
  Edit [`content/site.ts`](file:///c:/Users/pakhr/OneDrive/Desktop/Mangal%20Tech%20Studio/Mangal-Tech-Studio/content/site.ts) (WhatsApp numbers, Instagram handle, quick facts, marketplaces).
- **Pricing Plans & Packages:**  
  Edit [`content/pricing.ts`](file:///c:/Users/pakhr/OneDrive/Desktop/Mangal%20Tech%20Studio/Mangal-Tech-Studio/content/pricing.ts) (Prices in INR, feature checklists, turnaround times).
- **Services & Deliverables:**  
  Edit [`content/services.ts`](file:///c:/Users/pakhr/OneDrive/Desktop/Mangal%20Tech%20Studio/Mangal-Tech-Studio/content/services.ts) (Service titles, descriptions, deliverables).
- **Frequently Asked Questions:**  
  Edit [`content/faq.ts`](file:///c:/Users/pakhr/OneDrive/Desktop/Mangal%20Tech%20Studio/Mangal-Tech-Studio/content/faq.ts) (Questions and answers).

---

## 4. How to Add or Replace Portfolio Before/After Images

Portfolio projects display a draggable comparison slider between the **ordinary, unedited phone snapshot (Before)** and the **finished commercial studio visual (After)**.

1. Drop your two matched images into `/public/portfolio/`:
   - `public/portfolio/<slug>-before.jpg`
   - `public/portfolio/<slug>-after.jpg`
2. Open [`content/portfolio.ts`](file:///c:/Users/pakhr/OneDrive/Desktop/Mangal%20Tech%20Studio/Mangal-Tech-Studio/content/portfolio.ts) and add or update the item in the `portfolioItems` array:
   ```ts
   {
     id: "my-product-slug",
     title: "Product Name",
     category: "Cosmetics and Perfume", // Options: "Electronics" | "Cosmetics and Perfume" | "Jewellery" | "Fashion" | "Food"
     before: "/portfolio/my-product-slug-before.jpg",
     after: "/portfolio/my-product-slug-after.jpg",
     description: "Summary of the lighting and scene transformation.",
     deliverables: "Podium styling, realistic reflections, label fidelity"
   }
   ```

---

## 5. Deployment to Vercel

1. Push your changes to GitHub:
   ```bash
   git add .
   git commit -m "feat: launch Mangala Tech Studio Next.js website"
   git push origin main
   ```
2. In your [Vercel Dashboard](https://vercel.com):
   - Import the `Mangal-Tech-Studio` repository.
   - Under **Environment Variables**, add:
     - `WEB3FORMS_ACCESS_KEY` = your Web3Forms access key.
   - Click **Deploy**. Vercel will automatically build the Next.js App Router application with static generation and serverless API routing.

---

## 6. What the Studio Owner Needs to Provide (Final Checklist)

- [ ] **Custom Logo:** Replace `/public/logo.svg` with your official vectorized logo file.
- [ ] **Additional Portfolio Pairs:** Drop additional before/after image pairs into `/public/portfolio/` and declare them in `content/portfolio.ts`.
- [ ] **Founder Bio & Photo:** Add your founder bio or headshot inside `app/about/page.tsx` when ready.
- [ ] **Custom Domain:** Link your custom domain (e.g. `mangaltechstudio.com`) in the Vercel Domains settings.

---

&copy; Mangala Tech Studio. From Simple to Studio.
