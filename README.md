# 🥂 Aurum — Fine Dining Restaurant Website

A premium, luxury restaurant website built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, and **React Icons**.

---

## 🗂 Project Structure

```
aurum-restaurant/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx              ← Entry point
    ├── App.jsx               ← Root component
    ├── index.css             ← Global styles + Tailwind
    ├── data/
    │   └── menuData.js       ← All menu items, gallery & testimonial data
    ├── context/
    │   └── CartContext.jsx   ← Cart state (Context API + localStorage)
    ├── hooks/
    │   ├── useReveal.js      ← IntersectionObserver scroll-reveal hook
    │   └── useScrolled.js    ← Navbar scroll state hook
    └── components/
        ├── Loading.jsx        ← Full-screen loading animation
        ├── Navbar.jsx         ← Sticky transparent→solid nav + mobile menu
        ├── Hero.jsx           ← Parallax hero with Framer Motion animations
        ├── About.jsx          ← Image + text layout with stats
        ├── Menu.jsx           ← Category filter + animated grid
        ├── MenuCard.jsx       ← Individual food card with add-to-cart
        ├── Cart.jsx           ← Slide-in drawer + checkout + WhatsApp order
        ├── Gallery.jsx        ← Asymmetric grid + lightbox
        ├── Testimonials.jsx   ← Auto-advancing carousel with arrow controls
        ├── Booking.jsx        ← Reservation form with validation + success state
        ├── Contact.jsx        ← Map embed + hours + social links
        ├── Footer.jsx         ← Full luxury footer
        └── WhatsAppFloat.jsx  ← Floating pulsing WhatsApp button
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ (check with `node -v`)
- **npm** v9+ (check with `npm -v`)

### 1. Install dependencies

```bash
cd aurum-restaurant
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy to Vercel, Netlify, or any static host.

### 4. Preview production build locally

```bash
npm run preview
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Navbar** | Transparent → frosted glass on scroll, mobile hamburger menu |
| **Hero** | CSS parallax, staggered Framer Motion entrance animations |
| **About** | Scroll-reveal, stats grid, chef photo with badge overlay |
| **Menu** | 16 dishes across 4 categories, live filter, animated card grid |
| **Cart** | Slide-in drawer, qty controls, localStorage persistence |
| **Checkout** | Delivery form → dynamic WhatsApp order message |
| **Gallery** | Asymmetric CSS grid, hover zoom, Framer Motion lightbox |
| **Testimonials** | Auto-advancing carousel, swipe-like transitions, dot + arrow nav |
| **Reservations** | Date/time/guests form, validation, success confirmation |
| **Contact** | Google Maps embed (dark-filtered), hours, social icons |
| **Footer** | 4-column luxury footer |
| **WhatsApp Float** | Pulsing gold-shadow floating button |
| **Loading Screen** | Animated spinner with brand reveal |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#070608` / `#0d0b0e` |
| Card surface | `#141116` / `#1c1820` |
| Gold accent | `#b8860b` → `#d4a843` → `#f5e6b2` |
| Text primary | `#e8d5b0` |
| Display font | Cormorant Garamond (Google Fonts) |
| Body font | Montserrat (Google Fonts) |

---

## 📦 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Framer Motion 11**
- **React Icons 5**
- Context API for cart state
- `localStorage` for cart persistence
- WhatsApp Business API for order checkout

---

## 🔧 Customisation

### Update restaurant details
Edit `src/data/menuData.js` to change menu items, gallery photos, and testimonials.

### Update WhatsApp number
Search for `wa.me/+33123456789` in:
- `src/components/Cart.jsx` (checkout)
- `src/components/WhatsAppFloat.jsx` (floating button)

Replace with your actual WhatsApp Business number.

### Update Google Maps
In `src/components/Contact.jsx`, replace the `src` of the `<iframe>` with your own Google Maps embed URL.

---

## 🌐 Deployment

**Vercel (recommended):**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Drag & drop the dist/ folder to netlify.com/drop
```
