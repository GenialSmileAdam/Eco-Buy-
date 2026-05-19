# Eco-Buy Backend

Express + MongoDB API for the Sustainable Marketplace.

## Setup

1. Install dependencies from the project root:

```bash
npm install
```

2. Create `.env` from `.env.example` and set your MongoDB Atlas URI.
   Use the Atlas SRV format without a port number:

```text
mongodb+srv://username:password@cluster.mongodb.net/eco-buy
```

Do not use:

```text
mongodb+srv://username:password@cluster.mongodb.net:27017/eco-buy
```

3. Run the backend:

```bash
npm run dev
```

## API Routes

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/auth/profile` | Get logged-in user profile |
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Product details |
| POST | `/api/products` | Admin create product |
| PUT | `/api/products/:id` | Admin update product |
| DELETE | `/api/products/:id` | Admin delete product |
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart/add` | Add product to cart |
| POST | `/api/orders` | Create order |
| GET | `/api/orders/:id` | Get order |
| GET | `/api/carbon/:productId` | Product carbon label |
| POST | `/api/carbon/calculate` | Preview carbon score |

## Product Carbon Fields

Products automatically receive:

- `manufacturingEmission`
- `shippingEmission`
- `carbonFootprint`
- `carbonLabel`
- `sustainabilityScore`

The logic lives in `Backend/utils/carbonCalculator.js`.
