# 🍽️ ADIBA Restaurant Website v3

A full-stack restaurant website built with **React + TypeScript + Express + MySQL**.  
Includes a beautiful public website and a complete admin panel.

---

## ✨ Features

### Public Website
- **Home** — Hero section, featured dishes, testimonials, stats, story, CTA
- **Menu** — Full menu with live search, category filtering, availability badges
- **Gallery** — Masonry photo grid with lightbox viewer and keyboard navigation
- **About** — Story, values, milestones timeline, team profiles
- **Contact** — Contact form + embedded Google Map
- **Reservation** — Full booking form with occasion tags and time slots

### Admin Panel (`/admin`)
- **Dashboard** — Stats overview, recent reservations, quick actions
- **Menu Management** — Add / edit / delete dishes with image upload
- **Reservations** — View all bookings, mark read, update status, delete
- **Gallery** — Upload / delete photos with drag-and-drop support
- **Team** — Add / edit / remove staff profiles with photo upload

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 19, TypeScript, Tailwind CSS |
| Routing    | Wouter                            |
| Backend    | Express.js, TypeScript            |
| ORM        | Drizzle ORM                       |
| Database   | MySQL 8                           |
| Auth       | JWT (jsonwebtoken)                |
| Images     | Multer + Sharp (auto WebP convert)|
| Build      | Vite + pnpm workspaces            |

---

## 🚀 Setup Instructions

### 1. Prerequisites
- Node.js 20+
- pnpm (`npm install -g pnpm`)
- MySQL 8 running locally

### 2. Database Setup
Open **MySQL Workbench** (or any MySQL client) and run:
```sql
-- Run the entire file:
sql/setup.sql
```
This creates the database, all tables, and seeds sample data.

### 3. Environment Variables
```bash
cp .env.example .env
```
Edit `.env`:
```env
DATABASE_URL=mysql://root:YOUR_PASSWORD@localhost:3306/adiba_restaurant
JWT_SECRET=change-this-to-a-random-string
ADMIN_EMAIL=admin@adiba.com
ADMIN_PASSWORD=admin123
PORT=3001
```

### 4. Install Dependencies
```bash
pnpm install
```

### 5. Run in Development
```bash
pnpm dev
```
- Frontend: http://localhost:5173
- Backend:  http://localhost:3001
- Admin:    http://localhost:5173/admin

---

## 🔑 Admin Login
| Field    | Value              |
|----------|--------------------|
| Email    | admin@adiba.com    |
| Password | admin123           |

> Change these in your `.env` file before going live.

---

## 📦 Production Build
```bash
pnpm build
# Then start the server (serves the built frontend too):
pnpm start
```
Visit: http://localhost:3001

---

## 📁 Project Structure
```
adiba-v3/
├── client/                  # React frontend
│   └── src/
│       ├── components/      # Navbar, Footer, ScrollToTop
│       ├── pages/           # Home, Menu, Gallery, About, Contact, Reservation
│       │   └── admin/       # Dashboard, MenuAdmin, ReservationsAdmin, GalleryAdmin, TeamAdmin
│       ├── hooks/           # useReveal (scroll animations)
│       └── lib/             # api.ts (all fetch helpers)
├── server/                  # Express backend
│   └── src/
│       ├── db/              # Drizzle schema + connection
│       ├── middleware/       # JWT auth
│       └── routes/          # auth, menu, reservations, gallery, team
├── sql/
│   └── setup.sql            # Full DB setup + seed data
└── .env.example
```

---

## 🎨 Design System
- **Primary:** Deep Crimson `#8B1A1A`
- **Gold:** Warm Gold `#C9A84C`
- **Background:** Warm Cream `#FFF8F0`
- **Dark:** Near-black `#1A0A00`
- **Fonts:** Playfair Display (headings) + Inter (body)

---

## 📸 Image Uploads
- Uploaded images are stored in `server/uploads/`
- Automatically converted to **WebP** format via Sharp
- Menu images: resized to 800×600
- Gallery images: resized to 1200×900
- Team photos: resized to 400×400 (square)

---

## 🔧 Troubleshooting

**Database connection error?**
- Check MySQL is running: `sudo service mysql start`
- Verify `DATABASE_URL` in `.env`
- The server falls back to demo data if DB is unavailable

**Port already in use?**
- Change `PORT=3001` in `.env`
- Change the Vite proxy in `client/vite.config.ts` to match

**pnpm not found?**
```bash
npm install -g pnpm
```
