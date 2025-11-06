GenZ Tech – Monorepo
=====================

A full‑stack e‑commerce project built as a monorepo with three apps:

- frontend: Customer‑facing React app (Vite + React 19, MUI, Tailwind)
- admin: Admin dashboard (Vite + React 19, MUI, Tailwind)
- backend: REST API using Express, MongoDB (Mongoose), JWT auth, Cloudinary uploads, Stripe payments


Table of Contents
-----------------

- Overview
- Tech Stack
- Repository Structure
- Quick Start
- Environment Variables
- Scripts
- Development Workflow
- API Overview
- Build & Deployment
- Troubleshooting
- Contributing
- License


Overview
--------

GenZ Tech is a modern e‑commerce stack featuring a React frontend, a separate React admin dashboard, and a Node/Express backend with MongoDB. It includes authentication, product/catalog management, cart and orders, image uploads with Cloudinary, and Stripe checkout integration.


Tech Stack
----------

- Frontend: Vite, React 19, React Router, MUI, TailwindCSS, Axios
- Admin: Vite, React 19, MUI, TailwindCSS, Axios
- Backend: Node.js, Express, Mongoose (MongoDB), JWT, Multer, Cloudinary, Stripe
- Tooling: ESLint, Vite, Nodemon


Repository Structure
--------------------

```
GenZ Tech/
  admin/            # Admin dashboard (Vite + React)
    src/
    package.json
  frontend/         # Customer storefront (Vite + React)
    src/
    package.json
  backend/          # Express API + MongoDB + Stripe + Cloudinary
    controllers/
    models/
    routes/
    middleware/
    config/
    server.js
  Readme.md         # This file
```


Quick Start
-----------

Prerequisites:

- Node.js ≥ 18
- npm ≥ 9
- MongoDB connection string (Atlas or self‑hosted)
- Cloudinary account (for image uploads)
- Stripe account + secret key

Install dependencies (run each in its own folder):

```
# 1) Backend
cd backend
npm install

# 2) Frontend (customer app)
cd ../frontend
npm install

# 3) Admin (dashboard)
cd ../admin
npm install
```

Run in development (use three terminals):

```
# Terminal A – backend
cd backend
npm run server      # uses nodemon
# or: npm start     # plain node

# Terminal B – frontend
cd frontend
npm run dev         # Vite dev server (typically http://localhost:5173)

# Terminal C – admin
cd admin
npm run dev         # Vite dev server (typically http://localhost:5173 but another free port if occupied)
```


Environment Variables
---------------------

Create a `.env` file in `backend/` with the following keys:

```
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe
STRIPE_SECRET=your_stripe_secret_key

# CORS / Client origins (comma‑separated if multiple)
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
```

Notes:

- Frontend and admin apps may also use Vite env files (`.env`, `.env.local`) for their base API URL, e.g. `VITE_API_BASE=http://localhost:4000`.
- Ensure CORS on the backend allows both the customer site and the admin dashboard during development.


Scripts
-------

Frontend (`frontend/package.json`):

- dev: Vite dev server
- build: Vite build
- preview: Preview production build
- lint: ESLint

Admin (`admin/package.json`):

- dev: Vite dev server
- build: Vite build
- preview: Preview production build
- lint: ESLint

Backend (`backend/package.json`):

- server: Start with nodemon (development)
- start: Start with node (production)


Development Workflow
--------------------

1. Start the backend with `npm run server` in `backend/`.
2. Start the frontend with `npm run dev` in `frontend/`.
3. Start the admin with `npm run dev` in `admin/`.
4. Update `VITE_API_BASE` (if used) and CORS origins as needed.

Recommended ports (you can change them):

- Backend: 4000
- Frontend: 5173
- Admin: 5174


API Overview
------------

Base URL (dev): `http://localhost:4000`

Top‑level route groups (see `backend/routes/`):

- `/api/product` – product catalog (list, detail, create/update/delete for admins)
- `/api/user` – auth, profile
- `/api/cart` – cart management
- `/api/order` – order creation, listing, status updates, checkout (Stripe)

Controller logic is located in `backend/controllers/`, with data models in `backend/models/`. Authn/z is enforced via middleware in `backend/middleware/` (e.g., JWT, admin checks, multer for uploads).


Build & Deployment
------------------

Frontend/Admin builds:

```
cd frontend && npm run build
cd ../admin && npm run build
```

Backend production start:

```
cd backend && npm start
```

Deployment notes:

- The repo includes `vercel.json` files, indicating Vercel‑friendly setups. You can deploy `frontend/` and `admin/` as static sites (Vite build output) and the `backend/` as a Serverless/Node server (or host it on a separate Node host like Render/Railway/EC2).
- Remember to configure environment variables in your hosting provider (Mongo, JWT, Cloudinary, Stripe, allowed origins).


Troubleshooting
---------------

- Port already in use: change Vite ports via `--port` or free the port.
- CORS errors: ensure backend CORS `origin` includes both frontend and admin URLs.
- 401/403 auth errors: verify `JWT_SECRET`, token presence, and expiry.
- Image upload failures: confirm Cloudinary keys and that `multer` field names match the client.
- Stripe errors: verify the secret key and webhook (if used) configuration.


Contributing
------------

1. Fork the repo and create a feature branch.
2. Follow the coding style and run linters.
3. Open a PR with a clear description and screenshots where applicable.


License
-------

This project uses the ISC license (per `backend/package.json`). If you need a different license at the root, add a `LICENSE` file accordingly.


