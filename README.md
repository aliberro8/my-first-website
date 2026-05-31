# Fuel Your Fitness — Premium Gym Supplements & Gear
**CSCI390: Web Programming — Project Phase 2 Submission**

---

## 🚀 How to Open and Run in VS Code

If you opened this project in VS Code and saw a blank page or didn't know how to run it, follow these exact steps in your VS Code terminal:

1. **Open Terminal in VS Code:**
   Press `Ctrl + \`` (Control + Backtick) or go to the top menu: `Terminal > New Terminal`.

2. **Install Dependencies:**
   Run the following command to make sure all Node modules are downloaded:
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   In your lecture notes, Create React App (CRA) uses `npm start`. Because this project uses **Vite** (the modern standard for lightning-fast React development), use this command:
   ```bash
   npm run dev
   ```

4. **View in Your Browser:**
   Once you run `npm run dev`, VS Code terminal will show a local URL (e.g., `http://localhost:5173/`). Click or `Ctrl+Click` that link to open your fully working web application!

---

## 📋 Project Overview & Real-World Problem Solved
**Fuel Your Fitness** is a fully functional front-end Single Page Application (SPA) built for gym enthusiasts, bodybuilders, and athletes. It solves the real-world problem of navigating complex supplement catalogs by providing clean ingredient breakdowns, transparent pricing, responsive category filtering, and an instant interactive shopping cart.

---

## 🎯 Alignment with CSCI390 Phase 2 & Lecture Requirements

This application has been meticulously engineered to demonstrate all core concepts taught in **CSCI390**:

### 1. Frontend & React.js Fundamentals (Slides 2-10)
- **Component-Based Architecture:** The UI is modularized into reusable building blocks (`Navbar.tsx`, `ProductCard.tsx`, `Footer.tsx`, `Toast.tsx`).
- **JSX:** We utilize JavaScript XML to compose dynamic, declarative UI components.
- **Virtual DOM & Performance:** State updates (filtering products, updating cart quantities) trigger optimized Virtual DOM reconciliation without full page refreshes.

### 2. Modern ES6+ JavaScript Standard (Slides 12-19)
- **Arrow Functions:** All event handlers and utility functions use modern concise arrow syntax `() => {}`.
- **Variables (`let`, `const`):** Strictly enforces immutable `const` declarations and block-scoped `let` variables.
- **`.map()` Method with Keys:** Every product list, category grid, and cart list is rendered dynamically using array `.map()` with unique `key={product.id}` identifiers to optimize re-rendering.
- **Ternary Operators:** Conditional rendering (e.g., toggling Login vs. Register mode, checking if the cart is empty) is elegantly handled with `condition ? true : false`.
- **ES6 Modules:** Every component is cleanly organized into folders (`/components`, `/pages`, `/context`, `/data`) using standard `import` and `export default`.

### 3. React Props & Destructuring (Slides 10-12)
- Parent components pass data to child components via read-only props (e.g., `<ProductCard product={p} />`).
- Direct parameter destructuring is used across components for clean code: `function ProductCard({ product }) { ... }`.

### 4. Client-Side Routing with React Router (Slides 2-8)
- Employs `react-router-dom` (`HashRouter`, `Routes`, `Route`, `Link`, `NavLink`) for instant, client-side SPA transitions.
- **6 Integrated Pages** (Exceeds the 4-page minimum requirement):
  1. `/` (`Home.tsx`): Dramatic hero section, animated benefits ticker, category shortcuts, featured bestsellers.
  2. `/products` (`Products.tsx`): Interactive catalog with live search, category pills, and sorting (price low/high, top rated).
  3. `/about` (`About.tsx`): Company mission, interactive historical timeline, and team member showcase.
  4. `/contact` (`Contact.tsx`): Fully validated customer support form and contact details.
  5. `/cart` (`Cart.tsx`): Live shopping cart with item quantity increment/decrement, remove actions, subtotal/shipping calculations, and free-shipping progress indicator.
  6. `/login` (`Login.tsx`): Authentication portal with dynamic tabs for Sign In and Account Registration.

### 5. Event Handling & State (Slides 2-10)
- **Event Listeners:** Implements `onClick`, `onChange`, and `onSubmit` across interactive elements.
- **Event Object (`event.preventDefault()`):** Form submissions (Contact and Login) intercept default browser submission behavior to perform client-side state validation.
- **Global Context State Management:** Custom React Contexts (`CartContext` and `AuthContext`) manage user session data and shopping cart items, automatically syncing with browser `localStorage`.

---

## 📸 UI/UX Highlights & Responsive Design
- **Gym Aesthetic:** Styled with premium dark-mode obsidian `#0a0a0a` and high-contrast neon-yellow `#facc15` highlights.
- **Mobile Responsive:** Fully responsive layouts using Tailwind CSS flexbox and CSS Grid. Features a smooth mobile hamburger navigation drawer and responsive item grids that adapt perfectly from smartphones to widescreen monitors.
- **Toast Feedback:** Instant non-blocking toast notifications appear when products are added to the cart or forms are successfully submitted.

---

## 🛠️ Project Structure
```text
├── public/
│   └── images/
│       └── hero.jpg          # Cinematic gym hero background
├── src/
│   ├── components/
│   │   ├── Footer.tsx        # Responsive page footer
│   │   ├── Navbar.tsx        # Sticky header with mobile drawer & cart badge
│   │   ├── ProductCard.tsx   # Reusable product display card
│   │   └── Toast.tsx         # Notification feedback overlay
│   ├── context/
│   │   ├── AuthContext.tsx   # Global user login state & persistence
│   │   └── CartContext.tsx   # Global shopping cart logic & persistence
│   ├── data/
│   │   └── products.ts       # Structured product database & categories
│   ├── pages/
│   │   ├── About.tsx         # Mission, timeline & team page
│   │   ├── Cart.tsx          # Interactive shopping bag & checkout summary
│   │   ├── Contact.tsx       # Validated support inquiry form
│   │   ├── Home.tsx          # Landing page & featured collections
│   │   ├── Login.tsx         # Auth portal (Login / Register)
│   │   └── Products.tsx      # Full catalog with search & filter controls
│   ├── App.tsx               # Main entry point & routing configuration
│   ├── index.css             # Tailwind CSS & custom utility layer
│   └── main.tsx              # React DOM mounting
└── package.json              # Project dependencies & build scripts
```

---

## 📄 Setup Instructions for Evaluation
To verify the application locally or build for production:

```bash
# 1. Install all dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Create production-ready distribution bundle
npm run build
```
