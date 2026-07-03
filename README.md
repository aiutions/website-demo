# BetterGrow — Premium Nuts, Dried Fruits & Spices

A dynamic, animated demo website inspired by [bettergrow.ae](https://www.bettergrow.ae/) —
Better Grow General Trading LLC, a Dubai-based (Al Ras, Deira) foodstuff trading company
with a decade-long legacy in premium nuts, dried fruits and spices.

## Pages

- **`index.html` — Landing page.** Animated hero with orbiting product medallions,
  marquee ticker, brand story, animated stat counters, category showcase, featured
  products, rotating testimonials and a CTA into the store.
- **`shop.html` — E-commerce store.** Full catalogue of 21 fruits & nuts with AED
  per-kg pricing, category filter chips (Nuts / Dried Fruits), live search, sorting,
  and a slide-out cart with quantity steppers and a demo checkout.

## Features

- Fully static — no build step, no dependencies. Open `index.html` or serve the folder.
- Real product photography (licensed via Adobe Stock, stored in `images/`), with
  hand-drawn inline SVG art as an automatic fallback if a photo fails to load.
- Cart persists across pages via `localStorage`; free delivery over AED 100.
- Deep links: `shop.html?cat=nuts` / `shop.html?cat=fruits`.
- Scroll-reveal animations, hero parallax, hover micro-interactions, and
  `prefers-reduced-motion` support.
- **BetterGrow Assistant** — a client-side chat widget (no backend/API keys)
  that answers questions about products, prices, delivery, hours and the promo,
  recommends items, and adds them straight to the cart. Conversation persists
  across pages via `sessionStorage`.
- Responsive from mobile to desktop.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Structure

```
index.html        Landing page
shop.html         E-commerce store
css/style.css     Full theme (BGH brand: deep plum + orange on warm cream)
js/products.js    Product catalogue + SVG art library
js/main.js        Shared: nav, animations, cart drawer, checkout
js/shop.js        Shop: filter / search / sort / grid rendering
js/chatbot.js     Client-side BetterGrow Assistant (chat widget)
images/           Licensed Adobe Stock photography (products + category banners)
```
