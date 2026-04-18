# 🌿 Terra Harvest — Premium Dehydrated Fruits eCommerce

A full-stack, production-grade eCommerce platform for artisanal dehydrated fruits. Built with a **Next.js 15** frontend and a **Node.js / Express / MongoDB** backend.

![Terra Harvest](https://img.shields.io/badge/Terra%20Harvest-Live-brightgreen?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=flat-square&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen?style=flat-square&logo=mongodb)

---

## ✨ Features

### Storefront
- 🛍️ Full product catalog with category filtering, keyword search, and sort options
- 📦 Product detail pages with image gallery, star ratings, and stock status
- ⭐ Customer reviews & ratings system
- 🛒 Persistent shopping cart with live quantity management
- 💳 Complete checkout flow with order placement

### User Portal
- 🔐 JWT-based authentication (Sign Up / Log In / Log Out)
- 📜 Order history dashboard (`/my-orders`)
- 🔒 Route protection preventing unauthenticated access to secure pages

### Admin Panel (`/admin`)
- 📊 Live analytics dashboard (Revenue, Orders, Users, Products)
- 📋 Product management: Add, Edit, Delete with Cloudinary image uploads
- 🧾 Order management with status updates
- 🔑 Separate admin login flow

### Technical Highlights
- 🛡️ Backend hardened with Helmet, rate limiting, NoSQL injection protection
- 🌍 Full SEO with dynamic OpenGraph & Twitter Card metadata per product
- ✨ Premium skeleton loading states for seamless transitions
- 📱 Fully responsive across all screen sizes

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router), TypeScript, Tailwind CSS v4 |
| State Management | Redux Toolkit |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT (HTTP-only cookies) |
| Image Hosting | Cloudinary |
| Security | Helmet.js, express-rate-limit, mongo-sanitize, HPP |
| Fonts | Playfair Display, Inter (Google Fonts) |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local or MongoDB Atlas)
- **Cloudinary** account (for image uploads)

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd food_dehydrator

# Install all dependencies (backend + frontend)
npm run install-all
```

### 2. Configure Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<your-mongo-uri>
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=30d
CLIENT_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ADMIN_EMAIL=admin@terraharvest.com
ADMIN_PASSWORD=YourStrongAdminPassword123!
```

Create a `.env.local` file inside the `test_app/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Seed the Database

```bash
npm run seed
```

This creates a default admin user and populates sample products.

### 4. Run Development Servers

```bash
# From the root directory — runs both backend and frontend concurrently
npm run dev
```

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **API Health:** http://localhost:5000/api/health

---

## 🗂️ Project Structure

```
food_dehydrator/
├── backend/                  # Express.js API
│   ├── controllers/          # Route handlers
│   ├── middlewares/          # Auth, error, validation, upload
│   ├── models/               # Mongoose schemas
│   ├── routes/               # API route definitions
│   ├── utils/                # Seed script, helpers
│   └── server.js             # App entry point
│
├── test_app/                 # Next.js Frontend
│   ├── app/
│   │   ├── (auth)/           # Login & Signup pages
│   │   ├── admin/            # Admin dashboard & sub-pages
│   │   ├── components/       # Reusable React components
│   │   ├── my-orders/        # User order history
│   │   ├── products/         # Shop, product detail pages
│   │   ├── redux/            # Redux Toolkit slices & store
│   │   ├── lib/              # Axios API client
│   │   └── layout.tsx        # Root layout + metadata
│   └── middleware.ts         # Next.js route protection
│
└── package.json              # Workspace scripts (concurrently)
```

---

## 🌐 API Reference

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/health` | Public | Server health check |
| GET | `/api/products` | Public | List products with filters |
| GET | `/api/products/:slug` | Public | Single product by slug |
| POST | `/api/products/:id/reviews` | Private | Submit a product review |
| POST | `/api/orders` | Private | Create a new order |
| GET | `/api/orders/myorders` | Private | Get current user's orders |
| GET | `/api/orders` | Admin | Get all orders |
| GET | `/api/admin/analytics` | Admin | Revenue & stats dashboard |
| POST | `/api/auth/signup` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Log in |
| POST | `/api/auth/logout` | Private | Log out |

---

## 🔐 Default Admin Credentials

After running `npm run seed`, log in at `/admin/login`:

```
Email:    admin@terraharvest.com
Password: (as set in your .env ADMIN_PASSWORD)
```

> ⚠️ Change these credentials before deploying to production!

---

## 📦 Deployment

### Backend (Railway / Render)
1. Push the `backend/` folder to your platform
2. Set all environment variables from your `.env`
3. Set the start command: `node server.js`

### Frontend (Vercel)
1. Connect your repo to Vercel
2. Set the **Root Directory** to `test_app`
3. Add environment variables (`NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`)
4. Deploy

---

## 📄 License

MIT © Terra Harvest
