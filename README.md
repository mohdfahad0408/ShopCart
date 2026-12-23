# ShopCart

A responsive e-commerce storefront built with **React**, **Vite**, **Tailwind CSS**, and **React Router**. ShopCart lets users browse electronics, filter by category or search query, inspect product details, manage a shopping cart with live totals and toast notifications, and complete a simulated checkout flow.

## Features

- **Product Catalog & Filtering**: Browse 16 electronics items across `Laptop`, `Phone`, `Camera`, and `Tablet` categories (`src/Data/Data.js`), with live search by product name or description (`SearchFilter`) and category pill filtering (`CategoryFilter`).
- **Product Detail View**: Dedicated `/product/:id` route displaying product imagery, pricing in INR (`₹`), overview, highlights, and contextual **Add To Cart** / **ViewCart** actions.
- **Shopping Cart**: Global cart state managed via React Context (`src/Context/CartContext.js`) with quantity increment/decrement, single-item removal, item count badge in the navbar, and a sticky order summary on `/cart`.
- **Toast Notifications**: Instant feedback via `react-toastify` when adding new products to the cart.
- **Checkout & Order Confirmation**: Shipping form (`name`, `address`, `city`, `pin` code) and order summary on `/checkout` that clears the cart and renders an order confirmation screen (`OrderConfirmation`).
- **Interactive 404 Page**: Fallback `*` route (`PageNotFound`) featuring a mouse-tracking spotlight overlay.

## Tech Stack

- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: `react-router-dom` v7
- **Icons**: `lucide-react`
- **Notifications**: `react-toastify`
- **Linting**: `oxlint`

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx                   # Routes, ToastContainer, and cart state logic
    ├── main.jsx                  # Application entry point
    ├── index.css                 # Global styles & Tailwind CSS import
    ├── Context/
    │   └── CartContext.js        # CartContext, CartProvider, and useCart hook
    ├── Data/
    │   └── Data.js               # Static product catalog
    ├── Components/
    │   ├── CartItem.jsx          # Cart row with quantity controls & remove button
    │   ├── CategoryFilter.jsx    # Category filter bar
    │   ├── Footer.jsx            # Site footer
    │   ├── Loading.jsx           # Loading component
    │   ├── Navbar.jsx            # Sticky header with brand logo and cart badge
    │   ├── ProductCart.jsx       # Product card component
    │   └── SearchFilter.jsx      # Search input bar
    └── Pages/
        ├── ProductList.jsx       # Home catalog page (/)
        ├── ProductDetail.jsx     # Product details page (/product/:id)
        ├── Cart.jsx              # Shopping cart page (/cart)
        ├── CheckOut.jsx          # Checkout form & summary (/checkout)
        ├── OrderConfirmation.jsx # Confirmation view after checkout
        └── PageNotFound.jsx      # 404 fallback page (*)
```

## Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

```bash
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` across the project |

## Routes

| Path | Component | Description |
| --- | --- | --- |
| `/` | `ProductList` | Product catalog with search and category filters |
| `/product/:id` | `ProductDetail` | Individual product details and cart actions |
| `/cart` | `Cart` | Shopping cart items and order summary |
| `/checkout` | `CheckOut` | Shipping form and order confirmation |
| `*` | `PageNotFound` | 404 page with interactive spotlight effect |
