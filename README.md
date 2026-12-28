# Crease: paper model shop

A small e-commerce web application built with React for Web Application Development, Assignment No. 3.

**Live site:** https://simple-shop-flame-ten.vercel.app

## Features

- Browse eight paper models, search by name and filter by category
- Turn each model around or take it apart, piece by piece
- Prices in USD, PKR, EUR or GBP using live exchange rates
- Cart with quantities, a remove button and a total
- Checkout form (student project, no payment is taken)
- Loading, error and empty messages
- Responsive layout for phones and computers

## Built with

- React and Vite
- React Router for the pages
- Context API for the cart, currency and exchange rates
- Plain CSS and SVG
- [ExchangeRate-API](https://www.exchangerate-api.com/docs/free) as the public API (no key needed)

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, normally http://localhost:5173.

To make a production build, run `npm run build`.

## Pages

| Address | Page |
| --- | --- |
| `/` | Home with all the models |
| `/product/:id` | One model with its details |
| `/checkout` | Cart and checkout form |

## Folder structure

```
src/
  components/   Navbar, ProductCard, PaperModel, ModelViewer, CartItem, CheckoutForm...
  context/      ShopContext (cart, currency and exchange rates)
  data/         products.js (the models) and shapes.js (their 3D shapes)
  pages/        Home, Product, Checkout
  App.jsx       Routes
  main.jsx      Starts the app
```

## Deployment

The project is ready for Vercel. `vercel.json` sends every address to `index.html` so that React Router pages still open after a refresh.
