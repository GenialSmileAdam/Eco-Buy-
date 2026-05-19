# Eco-Buy

Eco-Buy is a sustainable marketplace project with:

- `src/`: the active React + Vite frontend.
- `Backend/`: the Express + MongoDB API.
- `Frontend/`: an older/starter frontend folder; Vite does not currently use this folder.

## Requirements

- Node.js 18 or newer
- npm
- MongoDB Atlas or another MongoDB connection string

## Environment

Create `.env` from `.env.example` and fill in real values:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/eco-buy
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
VITE_API_BASE_URL=http://localhost:5000/api
```

For MongoDB Atlas SRV URLs, do not add `:27017` after the host.

## Install

```bash
npm install
```

## Run

Run the backend in one terminal:

```bash
npm run dev:backend
```

Run the frontend in another terminal:

```bash
npm run dev:frontend
```

Then open:

- Frontend: `http://localhost:5173`
- Backend health check: `http://localhost:5000/api/health`

## Useful Scripts

```bash
npm run dev           # frontend only
npm run dev:frontend  # frontend only
npm run dev:backend   # backend only
npm run build         # production frontend build
npm run preview       # preview production frontend build
npm run check         # backend syntax check
```

## Integration Notes

The frontend auth flow uses the backend routes:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

Product browsing still uses the local demo product data in `src/data/products.js`. The backend product API is available at `/api/products` when you are ready to replace the demo catalog with database-backed products.
