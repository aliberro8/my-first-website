# Fuel Your Fitness

A fully client-side e-commerce web application for gym supplements and fitness gear, built with React 19, TypeScript, Tailwind CSS v4, and Vite. Submitted as the CSCI390 Phase 2 project.

---

## Table of Contents

- [Project Description](#project-description)
- [Live Demo](#live-demo)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Deployment](#deployment)
- [Team](#team)

---

## Project Description

**Fuel Your Fitness (FYF)** is a fully client-side single-page application (SPA) for an online fitness store. The project was developed as part of **CSCI390 — Web Development, Phase 2**, and demonstrates real-world frontend engineering practices including:

- **Component-driven architecture** — the UI is built from small, reusable React components
- **Context API state management** — global cart, auth, and toast state shared across the app without prop drilling
- **TypeScript** — strict types on all components, data models, and service functions
- **Responsive design** — fully mobile-friendly layout using Tailwind CSS utility classes
- **localStorage persistence** — cart and login session survive page refreshes
- **Single-file deployment** — the entire app compiles into one `index.html` via `vite-plugin-singlefile`, requiring no server

The store sells 16 products across four categories: **Protein**, **Performance**, **Recovery**, and **Gear**. Users can browse products, add them to a cart, apply a first-time buyer discount code, and complete a checkout flow with four payment method options. Order confirmations can be sent by email via EmailJS.

---

## Live Demo

[fuelyourfitness.netlify.app](https://fuelyourfitness.netlify.app/)

---

## Screenshots

### Home Page — Hero Section
![Hero Section](public/images/hero.jpg)

Full-screen hero with headline, CTA buttons, and a live stats bar.

### Auto-Sliding Product Carousel

The homepage features an auto-advancing carousel that cycles through the first 6 products every 4 seconds. Users can add products to the cart directly from the slide.

### Product Grid
![Product Grid](public/images/protein.jpg)

Category sections on the home page showing product cards with ratings, prices, and add-to-cart buttons.

### Products Page — Filter & Search

The `/products` page allows users to:
- Filter by category (All / Protein / Performance / Recovery / Gear)
- Search by product name or tagline
- Sort by featured / price low to high / price high to low / top rated

### Cart Page

The cart shows all added items with quantity controls, a first-time buyer promo code (`WELCOME10` for 10% off), real-time subtotal, tax (8%), and a free shipping threshold ($50+).

### Checkout Page

A two-column checkout layout with:
- Shipping address form
- Four payment methods: Visa/Mastercard, PayPal, Whish, Cash on Delivery
- Order summary with discount breakdown
- EmailJS order confirmation email (when configured)

### Login / Register

A tab-based auth card with form validation, allowing users to switch between Login and Register in the same view.

### About Page

Team section with photo/avatar cards and a vertical timeline of the company journey from 2020 to 2026.

---

## Features

| Feature | Details |
|---|---|
| Shopping cart | Add, remove, change quantities, persistent via localStorage |
| Promo code | `WELCOME10` gives first-time buyers 10% off |
| Checkout | 4 payment methods, shipping and tax calculation |
| Email confirmations | Order and newsletter emails via EmailJS |
| Auth | Login / Register with localStorage session |
| Search & filter | Category filter, text search, multi-sort on products page |
| Image fallbacks | SmartImage component tries multiple sources before showing a placeholder |
| Toast notifications | Auto-dismissing in-app notifications for cart actions |
| Responsive | Mobile-first layout, hamburger menu on small screens |
| Hero carousel | Auto-sliding featured product showcase with progress bar |
| Dark theme | Black/yellow brand palette |
| Single-file build | Entire app ships as one `index.html` — no server required |

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19.2.6 | UI library — components, hooks, context |
| [TypeScript](https://www.typescriptlang.org) | 5.9.3 | Static typing across all files |
| [Vite](https://vitejs.dev) | 7.3.2 | Dev server and production bundler |
| [Tailwind CSS](https://tailwindcss.com) | 4.1.17 | Utility-first styling |
| [React Router](https://reactrouter.com) | 7.15.1 | Client-side SPA routing (HashRouter) |
| [EmailJS](https://www.emailjs.com) | 4.4.1 | Email delivery without a backend |
| [clsx](https://github.com/lukeed/clsx) | 2.1.1 | Conditional className composition |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | 3.4.0 | Safe Tailwind class merging |
| [vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile) | 2.3.0 | Bundle entire app into one HTML file |

---

## Project Structure

```
react-web-development-project/
├── public/
│   └── images/               # Product photos and hero image
├── src/
│   ├── components/
│   │   ├── Footer.tsx         # Footer with newsletter signup
│   │   ├── HeroCarousel.tsx   # Auto-sliding product showcase
│   │   ├── Navbar.tsx         # Sticky navigation with cart badge
│   │   ├── ProductCard.tsx    # Reusable product card component
│   │   ├── SmartImage.tsx     # Image with automatic fallback chain
│   │   └── Toast.tsx          # App-wide toast notification system
│   ├── context/
│   │   ├── AuthContext.tsx    # Login/logout state (localStorage)
│   │   └── CartContext.tsx    # Cart items, discount, order tracking
│   ├── data/
│   │   └── products.ts        # Product catalogue (TypeScript typed)
│   ├── pages/
│   │   ├── About.tsx          # Team and company story
│   │   ├── Cart.tsx           # Shopping cart with order summary
│   │   ├── Checkout.tsx       # Multi-step checkout + EmailJS
│   │   ├── Contact.tsx        # Validated contact form
│   │   ├── Home.tsx           # Landing page with carousel + categories
│   │   ├── Login.tsx          # Login / register with validation
│   │   └── Products.tsx       # Full catalogue with filter/search/sort
│   ├── services/
│   │   └── emailService.ts    # EmailJS order + newsletter functions
│   ├── utils/
│   │   └── cn.ts              # clsx + tailwind-merge helper
│   ├── App.tsx                # Root component — providers + routing
│   ├── index.css              # Tailwind imports + global styles
│   └── main.tsx               # React DOM entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Setup Instructions

### Prerequisites

Make sure you have the following installed before proceeding:

- **Node.js** v18 or higher — [Download here](https://nodejs.org)
- **npm** v9 or higher (comes with Node.js)
- **Git** — [Download here](https://git-scm.com)

You can verify your versions by running:

```bash
node --version
npm --version
git --version
```

---

### 1. Clone the repository

```bash
git clone https://github.com/your-username/react-web-development-project.git
cd react-web-development-project
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Start the development server

```bash
npm run dev
```

Open your browser and go to `http://localhost:5173`. The app will reload automatically when you save changes.

---

### 4. Configure EmailJS (optional)

By default, checkout falls back to opening your mail client. To enable automatic emails:

1. Sign up at [emailjs.com](https://www.emailjs.com) (free tier — 200 emails/month)
2. Create an Email Service and connect your Gmail or Outlook account
3. Create two Email Templates:
   - **Order Confirmation** — variables: `{{order_number}}`, `{{customer_name}}`, `{{items_list}}`, `{{total}}`
   - **Newsletter Welcome** — variable: `{{to_email}}`
4. Open `src/services/emailService.ts` and fill in your credentials:

```ts
export const EMAILJS_CONFIG = {
  PUBLIC_KEY:           "your_public_key",
  SERVICE_ID:           "your_service_id",
  TEMPLATE_ORDER:       "your_order_template_id",
  TEMPLATE_NEWSLETTER:  "your_newsletter_template_id",
};
```

---

### 5. Build for production

```bash
npm run build
```

This outputs a single `index.html` file inside `dist/` — the entire app, self-contained with no external dependencies.

---

### 6. Preview the production build

```bash
npm run preview
```

Opens the production build at `http://localhost:4173`.

---

## Deployment

### Netlify (recommended)

The project is currently live at [fuelyourfitness.netlify.app](https://fuelyourfitness.netlify.app/).

To deploy your own copy:

1. Run `npm run build` to generate the `dist/` folder
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag and drop the `dist/` folder onto the Netlify dashboard
4. Your site will be live instantly

---

### GitHub Pages

**Step 1** — Push your code to GitHub:

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

**Step 2** — Build the project:

```bash
npm run build
```

**Step 3** — Install the `gh-pages` package and add a deploy script:

```bash
npm install --save-dev gh-pages
```

Add this to the `scripts` section of `package.json`:

```json
"deploy": "gh-pages -d dist"
```

Then run:

```bash
npm run deploy
```

**Step 4** — In your GitHub repository go to **Settings → Pages** and set the source to the `gh-pages` branch.

---

### Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New Project** and import your repository
3. Vercel auto-detects Vite — no configuration needed
4. Click **Deploy**

---

## Team

| Name | Role |
|---|---|
| ALI.B | Lead Developer |
| ADAM.B | Lead Developer |
| ALI.K | UI Designer |

---

## License

This project was created for educational purposes as part of CSCI390 at university. All product images are used for demonstration only.

---

Built for CSCI390 — Web Development · Phase 2 · May 2026
