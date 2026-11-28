# E-Shop — Front-End E-Commerce Demo

A responsive shopping website built with **HTML, CSS and vanilla JavaScript**. This project is front-end-only: it demonstrates product browsing, filtering, cart state management and a demo checkout flow without pretending to process real payments.

## Features

- Product catalogue with 20 products, categories and search.
- Category filtering, maximum-price filtering and sorting by price or name.
- Add-to-cart, quantity increment/decrement, item removal and clear-cart actions.
- Live cart count, subtotal, estimated 5% tax and a flat $5 shipping fee.
- Cart persistence with `localStorage`, including validation when saved data is restored.
- Compatibility with the original `cart` localStorage key.
- Client-side checkout form validation and a demo order confirmation.
- Responsive layout, lazy-loaded product images and image fallbacks.
- Cart UI is built with DOM elements and `textContent`, not unsafe HTML string injection.

## Run locally

1. Clone this repository.
2. Open `index.html` in a browser, or serve the folder with a local static server.
3. Add products, refresh the page to verify cart persistence, then test the filters and demo checkout.

No build tools or dependencies are required. GitHub Pages can host this static site.

## Project structure

```
Online-Shoping/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── products.js
│   └── app.js
└── README.md
```

## Cart calculation

- **Subtotal:** sum of each product price multiplied by its quantity.
- **Shipping:** $5 when the cart is not empty; otherwise $0.
- **Estimated tax:** 5% of the subtotal.
- **Total:** subtotal + shipping + estimated tax.

These rates are illustrative demo values, not real tax or shipping quotes.

## Important limitations

- There is no backend, database, account system or authentication.
- Checkout is a client-side demonstration. No payment gateway is connected and no order is transmitted or stored on a server.
- Product data is a static JavaScript array and product images are loaded from external image hosts.
- `localStorage` is browser-specific and must never be trusted for prices or payment state in a production store.

## Live demo

https://goutham022006.github.io/Online-Shoping/
