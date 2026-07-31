# ScrapYaar — Kabadiwala Web App (Frontend)

A modern, fully responsive React frontend for a doorstep scrap-collection
("kabadiwala") service — browse live scrap rates, book a pickup through a
guided multi-step form, track an active pickup, and more.

## Design concept

The visual identity is built around the actual object at the center of this
business: the **weighing-slip / scrap ticket**. Rate cards, booking
confirmations, and hero visuals all use a torn-ticket motif with a
monospace "receipt" typeface for numbers, paired with an earthy
green/brass palette (deep forest green, brass/scrap-metal gold, warm paper
background, rust-orange accent) instead of generic template colors.

- **Display type:** Space Grotesk (headings)
- **Body type:** Inter
- **Data/receipt type:** JetBrains Mono (rates, ticket numbers, weights)

## Features

- ⚡ Vite + React 18, fully componentized
- 🧭 Client-side routing with React Router (Home, Rate List, Book Pickup,
  Track Pickup, About, Contact, Login/Signup, 404)
- 🎟️ Signature "scrap ticket" UI component reused across the app
- 🎛️ Multi-step booking form with per-step validation, progress bar, and
  a generated booking ID on success
- 🔍 Searchable / filterable live rate list across 6 scrap categories
- 📦 Order tracking with a visual status timeline
- 💬 Testimonial carousel, FAQ accordion, animated stats counter
- 🎬 Scroll-triggered reveal animations via Framer Motion (respects
  `prefers-reduced-motion`)
- 📱 Fully responsive, mobile nav with hamburger menu
- ♿ Visible keyboard focus states throughout
- 🎨 Tailwind CSS with a custom design-token theme (`tailwind.config.js`)

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/     Reusable UI: Navbar, Footer, Hero, RateTicket, FAQ, etc.
  pages/          Route-level pages: Home, RateList, BookPickup, TrackOrder,
                  About, Contact, Login, NotFound
  data/           Static content: scrap rates, testimonials, FAQs
  index.css       Tailwind entry + global styles + ticket motif
  App.jsx         Route definitions
  main.jsx        App entry point
```

## Notes for going to production

This is a **frontend-only** build — forms currently simulate a successful
submission locally (no backend). To make it fully functional you would
plug in:

- A backend/API for bookings, tracking, and auth (Node/Express, Django,
  Firebase, Supabase, etc.)
- Real payment integration (Razorpay/UPI) at the booking-confirmation step
- Persisted user accounts on the Login/Signup page
- A geocoding/maps API if you want address autocomplete

All the UI, validation, and state management is already wired up so
swapping the mocked `setTimeout` calls for real `fetch`/API calls is the
main integration step.
