<<<<<<< HEAD
# 🌿 EcoCart — Sustainable Products Marketplace

A complete frontend for a sustainable e-commerce platform with carbon labeling, eco-scores, and real-time carbon tracking.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## 📁 File Structure

```
ecocart/
├── index.html                        # HTML entry + Google Fonts
├── vite.config.js                    # Vite config with @ alias
├── tailwind.config.js                # Custom eco color tokens
├── postcss.config.js
├── package.json
├── public/
│   └── favicon.svg                   # Green leaf favicon
└── src/
    ├── main.jsx                      # React DOM entry point
    ├── App.jsx                       # Router + Provider setup
    │
    ├── styles/
    │   └── index.css                 # Global CSS + Tailwind + animations
    │
    ├── utils/
    │   └── constants.js              # Colors, fonts, nav links, promo codes, etc.
    │
    ├── data/
    │   └── products.js               # 24 products, testimonials, orders, stats
    │
    ├── context/
    │   ├── CartContext.jsx           # useReducer cart + wishlist + eco packaging
    │   └── AuthContext.jsx           # Login / register with localStorage persist
    │
    ├── layouts/
    │   ├── MainLayout.jsx            # Navbar + <Outlet/> + Footer
    │   └── AuthLayout.jsx            # Minimal auth header + <Outlet/>
    │
    ├── components/
    │   ├── common/
    │   │   ├── Navbar.jsx            # Sticky, scroll-aware, search, user menu, cart badge
    │   │   ├── Footer.jsx            # Dark footer, 4 columns, newsletter
    │   │   └── EcoBadges.jsx         # EcoScoreBadge, CarbonBadge, EcoRing, SavingChip, StarRow
    │   ├── product/
    │   │   └── ProductCard.jsx       # Reusable card with cart/wishlist via CartContext
    │   └── filters/
    │       └── SidebarFilter.jsx     # Category, Eco Score, Carbon, Price, Material, Special filters
    │
    └── pages/
        ├── Home.jsx                  # Hero, stats, categories, featured, how-it-works, testimonials, CTA
        ├── Shop.jsx                  # Grid/list, search, sort, filters, pagination
        ├── ProductDetails.jsx        # Gallery, tabs (overview/materials/compare/reviews), related
        ├── Cart.jsx                  # Items, qty, eco packaging, promo codes, carbon banner
        ├── Checkout.jsx              # 3-step wizard: shipping → payment → review, order success
        ├── Dashboard.jsx             # Stats, carbon chart, eco ring, badges, recent orders
        ├── Login.jsx                 # Email/password form, demo credentials hint
        └── Register.jsx              # Name/email/password, strength meter, perks grid
```

---

## 🎨 Design System

| Token        | Value     | Usage            |
|--------------|-----------|------------------|
| `--eco-bg`   | `#F8F7F2` | Page background  |
| `--eco-primary` | `#2E7D32` | Green primary |
| `--eco-dark` | `#1B5E20` | Dark green hover |
| `--eco-light`| `#E8F5E9` | Light green tint |
| `--eco-accent`| `#66BB6A`| Accent/chips    |
| `--eco-text` | `#1B1B1B` | Body text        |
| Font Heading | Playfair Display | Display serif |
| Font Body    | DM Sans   | UI / Body text   |

---

## 🔐 Demo Credentials

Login with **any email** + any password of **6+ characters** → logs in as *Shreya Singh*.

Promo codes: `ECO10`, `GREEN20`, `SAVE15`

---

## 📦 Tech Stack

- **React 18** + Vite
- **React Router v6**
- **Lucide React** icons
- **Tailwind CSS** (utility helpers + custom tokens)
- **CSS custom properties** for design tokens
- **localStorage** for cart + auth persistence

---

## 🌿 Key Features

- Carbon CO₂ labeling on every product
- Eco Score (A+/A/B/C) grading system
- Real-time cart carbon tracking
- Eco Packaging toggle (+0.3 kg CO₂ saving)
- Promo code system
- Product filtering (category, score, carbon, price, material)
- Grid & list view toggle
- User dashboard with carbon savings chart + eco badges
- 3-step checkout wizard with order success state
- Fully responsive (mobile + desktop)

---

## 🚢 Deploy to Vercel

```bash
npm run build
# Then drag the `dist/` folder to vercel.com
# Or: npx vercel
```
=======
# Eco-Buy Sustainable Marketplace

Eco-Buy is organized for MERN team collaboration:

- `Backend/` contains the Express, MongoDB, JWT, and carbon labeling API.
- `Frontend/` contains the React folder structure and shared API client starter.

## Run Backend

```bash
npm install
cp .env.example .env
npm run dev
```

Set `MONGO_URI` and `JWT_SECRET` in `.env` before starting the server.

## Main Backend Routes

- `/api/auth`
- `/api/products`
- `/api/cart`
- `/api/orders`
- `/api/carbon`

The carbon scoring logic is in `Backend/utils/carbonCalculator.js`.
>>>>>>> d529c426619efac05766a9c90b0762fb735b325e
