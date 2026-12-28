# Simple Shop

A small e-commerce web application built with React for Web Application Development, Assignment No. 3.

## Features

- Browse products loaded from a public API
- Search by name and filter by category
- View the details of a product
- Add to cart, change quantities, remove items and see the total
- Checkout form (demo only, no payment is taken)
- Loading, error and empty messages
- Responsive layout for phones and computers

## Built with

- React and Vite
- React Router for the pages
- Context API for the products and the cart
- Plain CSS
- [DummyJSON](https://dummyjson.com/docs/products) as the product API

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
| `/` | Product list with search and category filter |
| `/product/:id` | Product details |
| `/cart` | Cart and checkout form |

## Folder structure

```
src/
  components/   Navbar, ProductCard, CartItem, CheckoutForm
  context/      ShopContext (products and cart)
  pages/        Home, ProductDetails, Cart
  App.jsx       Routes
  main.jsx      Starts the app
```

## Deployment

The project is ready for Vercel. `vercel.json` sends every address to `index.html` so that React Router pages still open after a refresh.
