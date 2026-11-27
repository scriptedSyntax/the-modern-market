# The Modern Market

Build a reusable, high-end e-commerce web application that can be showcased to prospective clients across multiple retail industries:

Core Requirements & Scope:
1. Multi-Industry Switcher:
   - Provide a discreet switcher (e.g. an elegant top-bar store selector: "Store: Veloce Apparel ▾ | Volt Tech & Electronics | Apex Electrical & Hardware | Bloom Beauty & Care | Haven Home & Living").
   - Crucial: DO NOT mention or label anything as "demo" anywhere in the UI, labels, or copy. It must feel 100% authentic, live, and production-ready.
   - Switching industries immediately updates the store name/branding, hero banner, category navigation, product catalog, product imagery (high quality Unsplash images), pricing, and relevant product specifications (e.g., sizes/colors for clothing, technical specs/voltage/warranty for electronics and electrical supplies).

2. Visual Design & Layout:
   - Strictly light mode: crisp white, clean off-white card surfaces, elegant zinc/slate typography, and generous white space.
   - Navigation bar and footer must share the exact same clean color treatment for balanced visual symmetry.
   - Minimalist, professional UI with less text, strong imagery, and clean Lucide iconography (shopping bag, search, filters, user, shield, truck).

3. Storefront Pages & Components:
   - Clean navigation bar with store selector, category links, search bar, currency, and cart drawer trigger with live badge count.
   - Dynamic Hero section with compelling headline, subtitle, and CTA.
   - Featured categories carousel / grid.
   - Curated product catalog with category filter tabs and search.
   - Interactive Product Detail modal or page view: multi-image gallery, dynamic variant selector (sizes, colors, or technical ratings), quantity picker, stock status, delivery guarantee, and "Add to Cart" button.

4. Cart & Simulated Checkout Flow:
   - Slide-out Cart Drawer with item thumbnails, quantity adjustment, remove button, order summary, free shipping meter, and "Proceed to Checkout".
   - Full realistic checkout experience:
     * Step 1: Customer details & shipping address (with convenient 1-click test fill button).
     * Step 2: Delivery options (Standard Courier, Express Same-Day).
     * Step 3: Payment method selection featuring:
       - Credit/Debit Card (card number, expiry, CVC, mock instant validation)
       - M-Pesa (phone number input, simulated STK push notification / PIN prompt countdown)
     * Step 4: Complete order action leading to a realistic Order Confirmation screen with order number, receipt details, estimated delivery date, and order tracking timeline.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/857c1838-cd31-4c10-9590-af1010aaa1a4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
