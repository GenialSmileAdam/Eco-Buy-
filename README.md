# EcoBuy — Sustainable Marketplace

EcoBuy is a full-stack eco-commerce platform where every product carries a carbon label and a sustainability score. Customers can browse and filter live catalog products from MongoDB, track their carbon impact in the UI, and earn sustainability badges — all backed by a Node.js API that calculates product emissions automatically.

---

## Table of Contents

1. [Quick Start](#1-quick-start)
2. [Environment Variables](#2-environment-variables)
3. [Available Scripts](#3-available-scripts)
4. [Site User Guide](#4-site-user-guide)
5. [API Reference](#5-api-reference)
6. [Project Structure](#6-project-structure)
7. [Deep Code Walkthrough — No MERN Experience Required](#7-deep-code-walkthrough--no-mern-experience-required)

---

## 1. Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- A MongoDB database — either [MongoDB Atlas](https://www.mongodb.com/atlas) (cloud, free tier works) or a local MongoDB install

### Steps

```bash
# 1. Install all dependencies (frontend + backend share one package.json)
npm install

# 2. Copy the example env file and fill in your values
cp .env.example .env
# Edit .env — at minimum set MONGO_URI and JWT_SECRET (see Section 2)

# 3. Seed the database with demo products, users, and orders
npm run seed

# 4. Start the backend (keep this terminal open)
npm run dev:backend

# 5. In a second terminal, start the frontend
npm run dev:frontend
```

Open **http://localhost:5173** in your browser.

The active Vite frontend lives in `src/`. The older `Frontend/` directory is not used by the root Vite config.

Demo accounts created by the seed script:

| Email | Password | Role |
|---|---|---|
| amara@example.com | password123 | customer |
| chidi@example.com | password123 | customer |
| fatima@example.com | password123 | customer |
| admin@example.com | password123 | admin |

---

## 2. Environment Variables

Create a `.env` file in the project root. All variables are required unless marked optional.

```env
# Backend port (default 5000 if not set)
PORT=5000

# MongoDB connection string
# Atlas example:  mongodb+srv://username:password@cluster.mongodb.net/eco-buy
# Local example:  mongodb://localhost:27017/eco-buy
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/eco-buy

# Secret used to sign JWT tokens — use a long random string, keep private
JWT_SECRET=replace-with-a-long-random-secret

# How long login tokens stay valid (optional, default 7d)
JWT_EXPIRES_IN=7d

# Frontend origin — used by the backend CORS policy
CLIENT_URL=http://localhost:5173

# Vite env var — tells the React app where the API lives
VITE_API_BASE_URL=http://localhost:5000/api
```

> **Atlas note:** Do not add `:27017` to an `mongodb+srv://` URL. Also make sure your current IP address is allowed in your Atlas cluster's Network Access settings.

---

## 3. Available Scripts

All scripts run from the project root.

```bash
npm run dev:frontend   # Start the Vite dev server (React app) on port 5173
npm run dev:backend    # Start the Express API with nodemon on port 5000
npm run dev            # Alias for dev:frontend
npm run seed           # Clear and re-seed MongoDB with demo data
npm run build          # Build the React app for production (output: dist/)
npm run preview        # Locally preview the production build
npm run check          # Syntax-check the backend JS files
```

---

## 4. Site User Guide

### Home Page (`/`)

The landing page has four sections:

- **Hero** — shows live stats (total products, categories, CO₂ tracked) pulled from the database.
- **Shop by Category** — five clickable category cards. Clicking one takes you directly to the Shop page with that category pre-filtered.
- **Featured Eco Products** — a tabbed grid showing products from the database. Tabs let you filter by Kitchen, Personal Care, or Home & Living. "All Products" opens the full Shop.
- **How Carbon Labels Work** — explains the A+/A/B/C eco scoring system.

### Shop Page (`/shop`)

The main product listing page.

**Sidebar filters (left panel):**

| Filter | How it works |
|---|---|
| Categories | Tick one or more categories. Click anywhere on the row (not just the checkbox) to toggle. |
| Eco Score | Filter by grade: A+ (excellent), A (very good), B (good), C (average). |
| Carbon Emission | Radio buttons: Low ≤20 kg, Medium ≤50 kg, All. |
| Price Range | Drag the slider or click the preset buttons (₦5k / 10k / 25k / 60k). |
| Material | Tag pills — click to toggle bamboo, organic cotton, glass, etc. |
| Special | New Arrivals (6 most recently added products) or Bestsellers (low-carbon products). |

**Top bar:**
- **Search** — filters by product name, category, or tag in real time.
- **Sort** — Featured, Price low→high, Price high→low, Best Rated, Eco Score, Lowest CO₂, New Arrivals.
- **View toggle** — switch between card grid and compact list view.

Active filters appear as removable chips above the product grid. "Clear all" resets everything.

**Pagination** — 12 products per page with numbered navigation.

### Product Details (`/product/:id`)

Click any product card to see:
- Full product image with zoom on hover. If the image fails to load, a coloured placeholder with the category initial is shown.
- Eco Score ring, CO₂ badge, star rating, variant, and quantity selector.
- **Overview tab** — key features and a carbon breakdown bar chart.
- **Materials & Impact tab** — material details table and lifecycle phases.
- **Compare tab** — side-by-side table comparing the product against a conventional alternative.
- **You May Also Like** — up to 4 related products from the same category.

Add to cart or wishlist directly from this page. On mobile, a sticky bottom bar shows the price and add-to-cart button.

### Cart (`/cart`)

Shows all items in your cart with:
- Per-item quantity controls and remove button.
- A live **carbon impact banner** showing total CO₂ footprint and kg saved versus conventional equivalents.
- **Eco Packaging toggle** — adds seed-paper wrap for +₦20 and saves an extra 0.3 kg CO₂.
- **Promo codes** — enter `ECO10` (10% off), `GREEN20` (20% off), or `SAVE15` (15% off).
- **Order Summary** — subtotal, shipping (free over ₦1,000), eco packaging fee, discount, and total.
- **Pair With** — suggested products from the live catalog not already in your cart.

### Checkout (`/checkout`)

A three-step form:
1. **Shipping** — name, address, city, state, phone. Choose Eco Delivery (₦800), Standard (₦1,500), or Express (₦3,000).
2. **Payment** — card number, expiry, CVV (UI only — no real payment processing).
3. **Review** — confirm order summary before placing the demo order.

Checkout is currently a front-end demo flow: on success, an order confirmation screen appears and the local cart is cleared. It does not call `POST /api/orders` yet.

### Register / Login (`/register`, `/login`)

Standard email + password forms. On successful login, a JWT token is stored in `localStorage` and sent with every subsequent API request.

### Dashboard (`/dashboard`)

Available to logged-in users only.

- **Stats row** — total CO₂ tracked, orders placed, eco badges earned, total spend.
- **Carbon Savings chart** — bar chart of CO₂ per month, built from real order data.
- **Eco Score ring** — always shows A+ (future: computed from purchase history).
- **Eco Badges** — six badges unlocked progressively:
  - First Eco Order — place 1 order
  - Carbon Hero — accumulate ≥10 kg tracked CO₂
  - Zero Plastic — place 1 order (all EcoBuy products are low-plastic)
  - Tree Planter — place 3 orders
  - Eco Veteran — place 5 orders
  - Green Champion — spend ≥₦50,000
- **Recent Orders** — fetched live from the database.

Sidebar navigation also includes My Favorites (local wishlist), My Impact (computed from orders), Addresses (saved in localStorage), and Account Settings (front-end profile preferences only).

---

## 5. API Reference

Base URL: `http://localhost:5000/api`

All endpoints that require a logged-in user expect the header:
```
Authorization: Bearer <token>
```

### Auth

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | No | Create a new account. Body: `{ name, email, password }` |
| POST | `/auth/login` | No | Login. Body: `{ email, password }`. Returns `{ token, user }` |
| GET | `/auth/profile` | Yes | Get the current user's profile |

### Products

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/products` | No | List all products. Query params: `?category=`, `?search=`, `?carbonLabel=LOW\|MEDIUM\|HIGH` |
| GET | `/products/:id` | No | Get a single product by MongoDB ID |
| POST | `/products` | Admin | Create a product. Carbon scores are calculated automatically on save. |
| PUT | `/products/:id` | Admin | Update a product |
| DELETE | `/products/:id` | Admin | Delete a product |

### Cart

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/cart` | Yes | Get the current user's server-side cart |
| POST | `/cart/add` | Yes | Add an item. Body: `{ productId, quantity }` |
| DELETE | `/cart/:productId` | Yes | Remove an item |

### Orders

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/orders` | Yes | Create an order. Body: `{ products: [{ productId, quantity }] }`. Reduces stock. |
| GET | `/orders/my-orders` | Yes | List the current user's orders |
| GET | `/orders/:id` | Yes | Get a single order (owner or admin only) |

### Carbon

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/carbon/:productId` | No | Get carbon details for a product |
| POST | `/carbon/calculate` | No | Calculate scores for arbitrary product data. Body: `{ material, shippingType, recyclable, biodegradable }` |

---

## 6. Project Structure

```text
Eco-Buy/
├── Backend/
│   ├── server.js                   # Express app entry point
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── models/
│   │   ├── User.js                 # User schema (hashed password)
│   │   ├── Product.js              # Product schema (auto carbon calc on save)
│   │   ├── Cart.js                 # Cart schema (array of {product, qty})
│   │   └── Order.js                # Order schema with status tracking
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth/*
│   │   ├── productRoutes.js        # /api/products/*
│   │   ├── cartRoutes.js           # /api/cart/*
│   │   ├── orderRoutes.js          # /api/orders/*
│   │   └── carbonRoutes.js         # /api/carbon/*
│   ├── controllers/
│   │   ├── authController.js       # register, login, profile handlers
│   │   ├── productController.js    # CRUD + search/filter handlers
│   │   ├── cartController.js       # add/remove/get cart handlers
│   │   ├── orderController.js      # create order, list orders handlers
│   │   └── carbonController.js     # carbon detail/calculate handlers
│   ├── middleware/
│   │   ├── authMiddleware.js       # JWT protect + admin role check
│   │   └── errorMiddleware.js      # 404 + global error handler
│   └── utils/
│       └── carbonCalculator.js     # Emission factor lookup + score formula
│
├── src/                            # React frontend (Vite)
│   ├── main.jsx                    # React DOM mount point
│   ├── App.jsx                     # Route definitions
│   ├── styles/
│   │   └── index.css               # Global CSS (animations, utility classes)
│   ├── context/
│   │   ├── AuthContext.jsx         # Login state, token storage, logout
│   │   └── CartContext.jsx         # Cart state, wishlist, totals (localStorage)
│   ├── services/
│   │   └── api.js                  # Typed fetch wrappers for every endpoint
│   ├── utils/
│   │   ├── productMapper.js        # Normalise API product → UI product shape
│   │   └── constants.js            # Colours, sort options, promo codes, etc.
│   ├── layouts/
│   │   ├── MainLayout.jsx          # Wraps pages with Navbar + Footer
│   │   └── AuthLayout.jsx          # Wraps login/register with minimal chrome
│   ├── pages/
│   │   ├── Home.jsx                # Landing page (hero, categories, featured)
│   │   ├── Shop.jsx                # Product listing with filters + pagination
│   │   ├── ProductDetails.jsx      # Single product view with tabs
│   │   ├── Cart.jsx                # Cart review + promo + eco packaging
│   │   ├── Checkout.jsx            # 3-step checkout form
│   │   ├── Login.jsx               # Login form
│   │   ├── Register.jsx            # Registration form
│   │   └── Dashboard.jsx           # User profile, orders, badges, chart
│   └── components/
│       ├── common/
│       │   ├── Navbar.jsx          # Sticky nav with search, cart badge, user menu
│       │   ├── Footer.jsx          # Site footer
│       │   └── EcoBadges.jsx       # EcoScoreBadge, CarbonBadge, EcoRing, etc.
│       ├── product/
│       │   └── ProductCard.jsx     # Reusable card for grid and list views
│       └── filters/
│           └── SidebarFilter.jsx   # All sidebar filter controls
│
├── seed.js                         # Seeds MongoDB with users, products, orders
├── package.json                    # Scripts + combined dependencies
├── vite.config.mjs                 # Vite build config
├── Frontend/                       # Older frontend copy, not used by root Vite
└── .env                            # Environment variables (not committed)
```

---

## 7. Deep Code Walkthrough — No MERN Experience Required

This section explains every layer of the project from first principles. No prior knowledge of Node.js, MongoDB, or React is assumed.

---

### 7.1 What is the MERN Stack?

MERN is an acronym for four technologies that together make a complete web application:

| Letter | Technology | Role |
|---|---|---|
| **M** | **MongoDB** | The database. Stores data as flexible JSON-like documents instead of rigid tables. |
| **E** | **Express** | A Node.js library for building web servers. Receives HTTP requests, runs logic, sends responses. |
| **R** | **React** | A JavaScript library for building user interfaces. Runs in the browser and updates the screen without full page reloads. |
| **N** | **Node.js** | A JavaScript runtime that lets you run JavaScript outside the browser — used to power the Express server. |

In EcoBuy, MongoDB stores products, users, carts, and orders. Express exposes them through an API, and the active React app displays live products and dashboard order history in the browser. The checkout screen is still a client-side demo and does not create API orders yet.

---

### 7.2 How the Two Halves Communicate

```
Browser (React)  ──HTTP requests──▶  Express server  ──Mongoose queries──▶  MongoDB
                 ◀──JSON responses──                  ◀──JS objects──────────
```

- The React app runs at `http://localhost:5173`.
- The Express server runs at `http://localhost:5000`.
- React calls the server using the browser's built-in `fetch()` function.
- The server queries MongoDB and returns JSON.
- React reads the JSON and updates the screen.

This separation means the frontend and backend are completely independent. They only talk through well-defined API endpoints.

---

### 7.3 The Backend — File by File

#### `Backend/server.js`

This is the first file Node.js runs. It:

1. Calls `require('dotenv').config()` — loads the `.env` file so `process.env.MONGO_URI`, `process.env.PORT`, etc. are available everywhere.
2. Creates an Express `app`.
3. Registers **middleware** — `cors` (allows the React app at port 5173 to call the server), `express.json()` (reads JSON request bodies).
4. Registers **route groups** — `/api/auth`, `/api/products`, `/api/cart`, `/api/orders`, `/api/carbon`. Each route group is defined in a separate file under `Backend/routes/`.
5. Registers error handlers (404 + global catch).
6. Calls `connectDB()` (connects to MongoDB), then `app.listen(PORT)` (starts accepting requests).

#### `Backend/config/db.js`

One function: `connectDB()`. It calls `mongoose.connect(MONGO_URI)`. Mongoose is an ODM (Object Document Mapper) — it wraps the MongoDB driver and lets you define schemas and query the database using JavaScript objects instead of raw queries.

#### `Backend/models/`

Mongoose models define the shape of data in MongoDB. Each model file exports a model class used by controllers to read and write documents.

**`User.js`**

Defines a user document:
- `name`, `email` (must be unique), `password` (stored as a bcrypt hash — never plain text), `role` (`customer` or `admin`).
- A `pre('save')` hook runs before every save. If the password field changed, it hashes the new password with `bcrypt.hash()`. This means you never accidentally store a plain-text password.
- A method `comparePassword(candidate)` runs `bcrypt.compare()` — used during login to check if the supplied password matches the stored hash.

**`Product.js`**

Defines a product document:
- `name`, `description`, `price`, `category`, `image`, `material`, `shippingType`, `stock`.
- Carbon fields: `manufacturingEmission`, `shippingEmission`, `carbonFootprint`, `carbonLabel` (`LOW`/`MEDIUM`/`HIGH`), `sustainabilityScore`.
- A `pre('save')` hook calls `calculateEcoScore(this)` (from `carbonCalculator.js`) and writes the result back to the document before it is saved. This means carbon data is always consistent with the product's material and shipping type — you cannot save a product with wrong carbon values.

**`Cart.js`**

Each user has at most one cart document. The cart holds an array of `{ product: ObjectId, quantity: Number }` items. The `product` field is a *reference* to a Product document (a MongoDB ObjectId). When you call `.populate('items.product')`, Mongoose replaces the ObjectId with the full product object.

**`Order.js`**

Records a completed purchase:
- `user` — reference to the User who placed it.
- `products` — array of `{ product, quantity, price, carbonFootprint }`. Price and carbon are snapshotted at order time so historical records are not affected by future product price changes.
- `totalPrice`, `totalCarbonFootprint`, `status` (`pending` → `paid` → `shipped` → `completed`).

#### `Backend/utils/carbonCalculator.js`

The carbon scoring engine. This is the heart of EcoBuy's eco credentials.

```
manufacturingEmission = emissionFactors[material]   (kg CO₂ per unit)
shippingEmission      = shippingFactors[shippingType] (kg CO₂)
carbonFootprint       = manufacturingEmission + shippingEmission

sustainabilityScore   = 100 - manufacturingEmission - shippingEmission
                        + 10 if recyclable
                        + 10 if biodegradable
                        (clamped to 0–100)

carbonLabel           = LOW    if carbonFootprint ≤ 20
                        MEDIUM if carbonFootprint ≤ 50
                        HIGH   if carbonFootprint  > 50
```

Material emission factors (kg CO₂):

| Material | Factor | Material | Factor |
|---|---|---|---|
| bamboo | 5 | paper | 8 |
| recycled_plastic | 12 | organic_cotton | 14 |
| glass | 18 | aluminum | 25 |
| plastic | 35 | polyester | 40 |
| leather | 55 | electronics | 70 |

Shipping emission factors (kg CO₂): `local` 5, `regional` 12, `international` 25, `express` 35.

#### `Backend/routes/`

Route files map URL paths to controller functions. Example from `productRoutes.js`:

```js
router.get('/',    getProducts);       // GET /api/products
router.get('/:id', getProductById);    // GET /api/products/abc123
router.post('/',   protect, adminOnly, createProduct); // POST /api/products (admin only)
```

`protect` and `adminOnly` are middleware functions from `authMiddleware.js` that run *before* the controller. If they fail (bad token, wrong role), they send an error response and the controller never runs.

#### `Backend/controllers/`

Controllers contain the actual logic for each endpoint.

**`authController.js — register`**
1. Check that `name`, `email`, `password` are present.
2. Check no user exists with that email (`User.findOne({ email })`).
3. Create the user (`User.create({...})`). The `pre('save')` hook hashes the password automatically.
4. Generate a JWT token with `jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn })`.
5. Send back `{ token, user }`.

**`authController.js — login`**
1. Find the user by email.
2. Call `user.comparePassword(password)` — returns true/false.
3. If true, generate and return a token.

**`productController.js — getProducts`**
1. Build a MongoDB filter object from query parameters (`category`, `search`, `carbonLabel`).
2. `Product.find(filter).sort({ createdAt: -1 })` — runs the query, sorted newest first.
3. Send back `{ success: true, count, products }`.

**`orderController.js — createOrder`**
1. Accept a `products` array in the request body (or fall back to the user's server-side cart).
2. For each item, fetch the product from the database and check stock.
3. Calculate `totalPrice` and `totalCarbonFootprint`.
4. `Order.create(...)` — saves the order.
5. Loop through items and reduce each product's stock with `$inc: { stock: -quantity }`.
6. Clear the user's server-side cart.

#### `Backend/middleware/authMiddleware.js`

**`protect`** — extracts the Bearer token from the `Authorization` header, verifies it with `jwt.verify()`, looks up the user in the database, and attaches it to `req.user`. If anything fails, sends a 401 Unauthorized response.

**`admin`** — checks `req.user.role === 'admin'`. Must run after `protect`.

---

### 7.4 The Frontend — File by File

#### `src/main.jsx`

The entry point. Imports `src/styles/index.css` and renders `<App />` into the `<div id="root">` element in `index.html`.

#### `src/App.jsx`

Defines the URL routes using React Router and wraps the route tree in `CartProvider` and `AuthProvider` so every component can access cart and auth state. Each `<Route>` maps a URL path to a page component. Routes inside `<MainLayout>` get the Navbar and Footer; routes inside `<AuthLayout>` get minimal chrome.

#### `src/context/AuthContext.jsx`

A React Context that holds the currently logged-in user. Any component can call `useAuth()` to get:
- `user` — the current user object (or null if not logged in)
- `login(token, user)` — stores the token in `localStorage`, sets the user in state
- `logout()` — clears localStorage, resets user to null

Because this is a Context, setting the user in one place (e.g., the Login page) immediately updates every component that reads it (e.g., the Navbar user menu).

#### `src/context/CartContext.jsx`

A React Context that holds the shopping cart entirely in the browser (no server sync while shopping). Provides:
- `items` — array of `{ id, name, price, qty, co2, image, ... }`
- `addToCart(product)` / `removeFromCart(id)` / `updateQty(id, qty)`
- `subtotal`, `totalCO2`, `shipping`, `ecoFee` — computed values
- `toggleWishlist(product)` / `isWishlisted(id)`
- `ecoPackaging` toggle

The cart is saved to `localStorage` on every change so it persists across page refreshes.

#### `src/services/api.js`

All network calls live here. This file exports grouped objects (`authApi`, `productApi`, `cartApi`, `orderApi`, `carbonApi`), each containing typed async functions.

The core function is `apiRequest(path, options)`:
1. Reads the JWT token from `localStorage`.
2. Adds `Authorization: Bearer <token>` to the headers if a token exists.
3. Calls `fetch(API_BASE_URL + path, options)`.
4. Parses the JSON response.
5. Throws an `Error` if `response.ok` is false (status 4xx/5xx).

Every page that needs data calls one of these functions instead of writing `fetch()` directly, keeping network logic in one place.

#### `src/utils/productMapper.js`

The API returns raw database objects. The frontend needs extra UI fields (`ecoScore`, `badge`, `badgeColor`, `tag`, `saving`, `rating`, `newArrival`, etc.). The mapper bridges that gap.

**`normalizeProduct(product)`** — takes a raw API product and returns a new object with:
- `id` (from `_id` or `id`)
- `co2` (from `carbonFootprint`)
- `ecoScore` — derived from `sustainabilityScore` (≥85 → A+, ≥70 → A, ≥50 → B, else C)
- `badge` / `badgeColor` — derived from `carbonLabel`
- `tag` — formatted string combining material, carbon label, category
- `rating` — deterministic pseudo-random number from the product's ID characters
- `newArrival`, `bestseller` — boolean flags

**`productsFromResponse(response)`** — calls `normalizeProduct` on every item in the response, then marks the 6 most recently created products as `newArrival: true`.

**`getEcoPlaceholder(name, category)`** — returns a `data:image/svg+xml` URL. When a product image fails to load (`onError`), this SVG is used as the fallback. It shows the category name and the product's initial letter on a category-specific background colour — so every product always has a viewable image.

#### `src/utils/constants.js`

Static values that do not come from the database:
- `ECO_GRADES` — the colour + label for each A+/A/B/C grade
- `CATEGORY_META` — icons and accent colours for the five main categories
- `SORT_OPTIONS` — the dropdown options in the Shop page sort menu
- `PROMO_CODES` — the three valid discount codes and their percentages
- `SHIPPING_METHODS` — the three checkout shipping tiers with prices and CO₂ figures

#### `src/pages/Home.jsx`

Fetches all products from `/api/products` on mount. Passes that array to four child sections:

- **`Hero`** — computes live stats (total products, categories, CO₂ tracked) directly from the products array.
- **`Categories`** — renders cards for the main categories defined in `CATEGORY_META` when matching products exist. Each card navigates to `/shop` with `state={{ category: name }}` — the Shop page reads this state and pre-applies the category filter.
- **`FeaturedProducts`** — tabs let the user preview up to 8 products from specific categories. The "All Products" button opens the full Shop.

#### `src/pages/Shop.jsx`

The main product browser. Key mechanics:

1. **Mount** — `window.scrollTo(0,0)` resets scroll position. Fetches products from the API.
2. **Navigation state** — an effect reads `location.state.category` (set by Home category cards) and `location.state.searchQuery` (set by the Navbar search) to pre-populate filters.
3. **`filtered` memo** — recomputes whenever `search`, `filters`, `sort`, or `products` changes. Applies each active filter in sequence, then sorts. The `products` dependency is critical — without it the memo would not re-run when the API response arrives.
4. **Pagination** — slices `filtered` into pages of 12.
5. **`SidebarFilter`** — receives `filters` and `setFilters` as props. All filter logic lives in the parent (Shop); the sidebar is purely presentational.

#### `src/components/filters/SidebarFilter.jsx`

Renders all filter controls. Each section is collapsible. Important patterns:

- **Category rows** — the entire `<label>` has an `onClick`. The inner `Checkbox` component's `onChange` is intentionally empty to avoid double-firing when clicked. Clicking anywhere on the row toggles the filter.
- **Carbon radio buttons** — the setter uses the functional form `setFilters(p => ({ ...p, maxCO2: p.maxCO2===opt.max ? 120 : opt.max }))`. Using `p.maxCO2` (current state at update time) instead of `filters.maxCO2` (captured at render time) avoids a React stale-closure bug.
- **Material pills** — plain `<button>` elements that call `toggleArr('materials', mat)`.

#### `src/pages/ProductDetails.jsx`

Fetches the product by ID on mount (`productApi.details(id)`), then fetches the full product list to compute "related products" (same category, different ID). Uses three tabs (Overview, Materials & Impact, Compare) rendered with simple `activeTab === N` conditionals.

#### `src/pages/Cart.jsx`

Reads everything from `CartContext` — no API calls for the cart itself. Fetches the full product list to populate the "Pair With" suggestions (products not already in the cart). Promo code validation is entirely client-side against the `PROMO_CODES` constant.

#### `src/pages/Dashboard.jsx`

On mount, calls:
- `authApi.profile()` — refreshes the user object from the server.
- `orderApi.listMine()` — fetches the user's order history.

From the orders array, it computes:
- The monthly carbon chart data.
- Dynamic badge unlocks — e.g., "First Eco Order" unlocks when `orders.length >= 1`, "Carbon Hero" when total tracked CO₂ ≥ 10 kg.

#### `src/components/common/EcoBadges.jsx`

Reusable eco-rating UI pieces used across multiple pages:
- `EcoScoreBadge` — coloured pill with the A+/A/B/C grade.
- `CarbonBadge` — CO₂ value pill.
- `EcoRing` — circular SVG progress ring drawn with `stroke-dashoffset` maths.
- `SavingChip` — green chip showing the CO₂ saving text.
- `StarRow` — star rating display from a numeric rating.

#### `src/components/product/ProductCard.jsx`

A single card displayed in the Shop grid or Home featured section. When the product image URL fails to load (`onError`), the `src` is replaced with the SVG data URI from `getEcoPlaceholder`. Uses `CartContext` to show an "Added" state if the product is already in the cart.

---

### 7.5 Authentication Flow — Step by Step

```
1. User fills in /register form
2. React calls authApi.register({ name, email, password })
3. Express receives POST /api/auth/register
4. authController creates a User document — bcrypt hashes the password before saving
5. authController signs a JWT:  jwt.sign({ id: user._id }, JWT_SECRET)
6. Express returns { token, user }
7. React stores token in localStorage via AuthContext.login()
8. User is now "logged in"

9. User navigates to /dashboard
10. React calls authApi.profile() — apiRequest adds "Authorization: Bearer <token>"
11. authMiddleware.protect() extracts the token, verifies it with JWT_SECRET
12. If valid: attaches the user to req.user, passes to next()
13. authController.getProfile() returns req.user
14. Dashboard renders the user's name, orders, etc.

15. User logs out — AuthContext.logout() removes token from localStorage
16. Next API call has no Authorization header → 401 Unauthorized
```

---

### 7.6 Carbon Score Flow — Step by Step

```
1. Admin POSTs to /api/products with { name, material: 'bamboo', shippingType: 'local', recyclable: true, ... }
2. Express creates a new Product document
3. Mongoose pre('save') hook fires automatically
4. calculateEcoScore({ material: 'bamboo', shippingType: 'local', recyclable: true }) is called:
     manufacturingEmission = 5    (bamboo factor)
     shippingEmission      = 5    (local factor)
     carbonFootprint       = 10
     sustainabilityScore   = 100 - 5 - 5 + 10 (recyclable) = 100 → clamped to 100
     carbonLabel           = LOW  (≤ 20 kg)
5. These values are written back to the document before it is saved to MongoDB
6. GET /api/products returns the product with all carbon fields populated
7. productMapper.normalizeProduct() reads carbonLabel='LOW' → ecoScore='A+', badge='Low Carbon'
8. ProductCard renders the green A+ badge and the CO₂ value
```

---

### 7.7 Data Flow for the Shop Page — Step by Step

```
1. User visits /shop
2. Shop component mounts
3. window.scrollTo(0,0) — reset scroll to top
4. useEffect fires: productApi.list() → GET /api/products
5. Express runs getProducts() → Product.find({}) → MongoDB returns all products
6. Response: { success: true, products: [...] }
7. productsFromResponse() normalises each product (adds ecoScore, badge, co2, etc.)
   The 6 newest products are flagged newArrival: true
8. setProducts(normalised) — React re-renders
9. filtered useMemo re-runs because products changed
10. No active filters → filtered = all products
11. paginated = filtered.slice(0, 12) — first 12 products
12. ProductCard grid renders

13. User clicks "Kitchen" category filter
14. setFilters({ categories: ['Kitchen'] }) → filters state changes
15. filtered useMemo re-runs → only Kitchen products pass
16. paginated updates → grid re-renders with Kitchen-only products

17. User clicks a category card on Home (e.g. "Personal Care")
18. React Router navigates to /shop with state={ category: 'Personal Care' }
19. Shop mounts fresh, location.state.category = 'Personal Care'
20. useEffect reads state → setFilters({ categories: ['Personal Care'] })
21. Products load, filtered memo applies category filter automatically
```

---

### 7.8 Why Certain Patterns Were Chosen

**Why is the cart in localStorage instead of the database?**
Server-synced carts require a login before anything can be added to the cart, which is bad UX for browsing. The local cart lets anyone add products instantly. The backend cart and order endpoints exist, but the active checkout flow has not been wired to create server-side orders yet.

**Why does `productsFromResponse` mark the 6 newest as `newArrival`?**
The Product schema has no `newArrival` field. Deriving it from the response guarantees the "New Arrivals" filter in the sidebar always has results, regardless of when the database was seeded.

**Why are category filter rows `<label onClick>` instead of `<label><input type=checkbox>`?**
The design uses a custom styled `Checkbox` div (not a native `<input>`). To keep the entire row clickable, the toggle is placed on the `<label>`'s `onClick`. The Checkbox's `onChange` is set to `() => {}` to prevent the click event from firing the toggle twice (once from Checkbox, once bubbling to label).

**Why use a JWT instead of sessions?**
JWTs are stateless — the server does not need to store session data. Any server instance can verify a JWT using only the `JWT_SECRET`. This makes the API easy to scale.

**Why does `filtered` in Shop.jsx depend on `products`?**
`useMemo` only re-runs when its dependency array values change. If `products` is not listed, the memo is computed once (when `products` is still `[]`), and never updates when the API response arrives — causing the page to appear empty until something else changes `filters`.
