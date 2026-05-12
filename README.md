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
