# Bloom & Co. Floral Studio — Website

A lean, mobile-first website for a boutique floral shop. Static HTML + CSS + vanilla JS — **no build step, no framework, no backend to maintain**. Host it almost anywhere for free and it just works.

```
bloom-co/
├── index.html        Homepage — hero, featured bouquets, zip checker, story teaser, Instagram grid
├── shop.html         Ordering — filter bouquets by occasion (Weddings / Sympathy / Birthdays / Just Because)
├── checkout.html     Delivery details, zip validation, same-day scheduling, payment placeholder
├── about.html        The three-generation family story + timeline
├── contact.html      Contact form + click-to-call for wedding consultations
├── prelaunch.html    Pre-launch Mother's Day landing page (email capture + countdown)
├── 404.html          Branded not-found page
├── netlify.toml      Netlify config (publish root, caching, security headers)
├── css/styles.css    Design system (sage / blush / cream, Playfair serif, mobile-first)
├── js/
│   ├── data.js       ★ ALL site content lives here (products, zips, phone, hours, photos)
│   ├── delivery.js   Zip-code validation + same-day cutoff logic
│   ├── cart.js       Persistent cart (localStorage) + slide-out drawer
│   ├── main.js       Shared UI: mobile nav, toasts, image fallback
│   ├── shop.js       Product grid + occasion filters
│   ├── checkout.js   Checkout flow + order success
│   ├── contact.js    Contact form validation
│   ├── prelaunch.js  Pre-launch page: countdown + email capture
│   └── home.js       Homepage grids + zip checker
└── assets/           Favicon, logo mark, graceful image fallbacks
```

## Customizing (the only file you really need to touch)

**`js/data.js`** holds everything editable — and the whole site (footers, contact page, call buttons, hero photos) is wired to it via `data-dyn`/`data-img` attributes filled by `js/main.js`. Change a value here and it updates site-wide; no other file needs touching:

| What | Where |
|---|---|
| Phone, email, address, hours, Instagram, maps link | `BLOOM.config` — flows to every footer, the contact page, click-to-call buttons |
| Page photos (hero, story, about, generations, wedding) | `BLOOM.images` — drop your photos in `assets/images/` and set e.g. `hero: "assets/images/hero.jpg"` |
| Products, prices, descriptions, categories | `BLOOM.products` (each product's `img` can be a local path too) |
| Which items show on the homepage | `featured: true` on a product |
| Delivery area | `BLOOM.serviceZips` — add/remove 5-digit zips |
| Same-day cutoff | `BLOOM.config.sameDayCutoffHour` (14 = 2pm) |
| Delivery fee / free-delivery threshold | `BLOOM.config.deliveryFee`, `freeDeliveryOver` |
| Instagram grid photos | `BLOOM.instagram` |

**Colors & fonts** live at the top of `css/styles.css` as CSS variables — change sage/blush/cream in one place.

**Photos are placeholders.** They load from the Unsplash CDN with a graceful local fallback. Before launch, replace the URLs in `data.js` with your own photography (they're easy to find — every `https://images.unsplash.com/...` line). The fallback image (`assets/images/fallback.svg`) is a designed placeholder, so the site never looks broken.

## What works right now

- ✅ Mobile-first, responsive (hamburger nav under 720px)
- ✅ Cart persists in `localStorage` — survives refresh, closes and reopens the browser
- ✅ Filter shop by occasion
- ✅ Zip checker validates against the service-area list
- ✅ Same-day logic: orders placed **before the cutoff hour (2pm local)** get a "Today — Same-Day" option; after 2pm the option is removed and the earliest date is offered
- ✅ Free delivery over $100
- ✅ Checkout: delivery vs. pickup, scheduled date, order summary with live totals, mock payment, order confirmation
- ✅ Contact form with validation and success state
- ✅ Click-to-call (`tel:`) buttons for wedding consultations — prominent and mobile-friendly

## Before launch (go-live checklist)

1. **Photos** — replace every Unsplash URL in `js/data.js` with real shop photography.
2. **Contact form** — two options, both free:
   - **Netlify**: the form already has `data-netlify="true"`. Deploy to Netlify, and in *Site settings → Forms* set your email notification address. Done — zero code.
   - Otherwise, point the form at [Formspree](https://formspree.io) by changing the `action` in `contact.html` and letting it submit natively.
3. **Payments** — `checkout.html` shows a clearly-labeled demo form. Plug in [Stripe Checkout](https://stripe.com/docs/payments/checkout) (or the shop's POS integration) where the demo validation happens in `js/checkout.js` → `placeOrder()`.
4. **Instagram** — the homepage shows a styled grid of your photos as a stand-in. To embed the real feed, drop Instagram's official embed widget (or a service like Juicer/Curator) into the `#ig-grid` container on `index.html`. Update the handle in `BLOOM.config.instagram`.
5. **Real phone number, email, address, hours** in `js/data.js`.
6. **SEO** — page titles/descriptions are already written; update the business details when you know your domain.

## Pre-launch page (`prelaunch.html`)

A standalone landing page for collecting Mother's Day interest before the shop officially opens. It has:

- **Email capture** (name + email + optional zip) — Netlify-ready like the contact form; submissions land in your Netlify Forms inbox and the optional zip tells you where demand is building.
- **Live countdown** to the next Mother's Day (second Sunday of May — computed automatically, so it never needs updating).
- Teasers of same-day delivery, the family story, and social proof.

Use it as the homepage until launch (rename to `index.html` and park the real homepage elsewhere), or keep it at its own URL like `your-site.netlify.app/mothers-day` and link to it from your Instagram bio.

## Deploying (free) — two ways to go live

The site is already Netlify-ready: `netlify.toml` sets caching + security headers and a branded 404, and the contact form submits to Netlify's built-in form handler (so you get email notifications with zero backend).

### Option A — Netlify Drop (no git, ~30 seconds)

1. Go to **https://app.netlify.com/drop** (free account, no card).
2. Drag this **`bloom-co` folder** onto the page and drop it.
3. Netlify builds it instantly and hands you a URL like `random-name.netlify.app`.
4. Rename it: **Site settings → Site details → Change site name** (e.g. `bloom-and-co`).
5. Turn on form emails: **Site settings → Forms** → set the notification email.

> Dragging the folder again later overwrites it, but with no git history. For the permanent one-click setup below, use Option B.

### Option B — Deploy to Netlify button (one click, after git)

1. **Push the site to GitHub first** (this folder as the repo root — `netlify.toml` already sits next to the site files):
   ```bash
   git init
   git add .
   git commit -m "Launch Bloom & Co. site"
   git remote add origin https://github.com/you/bloom-and-co.git
   git push -u origin main
   ```
2. Open your GitHub repo page, and click the **Deploy to Netlify** button below (replace `<YOUR-REPO-URL>` with your repo's address, e.g. `https://github.com/you/bloom-and-co`):

   [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=<YOUR-REPO-URL>)

3. Netlify detects `netlify.toml`, publishes the folder, and gives you a site URL.
4. From then on, **every `git push` redeploys automatically** — the real one-click workflow.
5. Set your custom domain (optional): **Domain settings → Add custom domain**.
6. Form emails: **Site settings → Forms** → notification email.

### Everywhere else

- **Vercel / Cloudflare Pages / GitHub Pages** — point any of them at this folder (or the repo) and it just works; they ignore `netlify.toml` (the 404 and security headers become optional extras).
- **Any shared host** — upload the files and you're live.

### Custom domain (any option)

Buy a domain (e.g. `bloomandcoflowers.com`), then add it in Netlify's **Domain settings** and point your registrar's nameservers to Netlify — it walks you through it step by step.

## Phase 2 (designed to bolt on later)

The architecture is deliberately simple so additions don't require a rewrite:

- **Loyalty program** — add a `loyalty.js` that reads the same `localStorage` cart and awards points per order (hook into `placeOrder()` in `checkout.js`).
- **Flower subscriptions** — products already have categories; add a `subscription` field in `data.js` and a toggle on product cards, then a recurring-charge flag in Stripe Checkout.
- **Gift cards** — Stripe has native gift-card products; treat as a product with a custom price input.

Each is a new JS file + a small amount of markup — nothing in the core needs restructuring.

## Running locally

Just open `index.html` in a browser — no server required. (A tiny local server like `python -m http.server` also works if you prefer.)
