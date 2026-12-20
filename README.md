# BUN & DONE — Interactive Burger & Box Builder

An interactive, playful **2.5D isometric burger & meal-box customizer** with a **React + Vite** frontend and an **Express** backend API. Users open a branded Bun & Done takeaway box, assemble their custom burger layer by layer, squeeze sauces directly onto the stack, pair a side, review an itemized thermal receipt, and submit their order to the backend kitchen API.

---

## Architecture

```text
burger/
├── README.md
├── .gitignore
├── backend/                          # Node.js + Express REST API + SQLite (port 5000)
│   ├── .env                          # Local backend env config (gitignored)
│   ├── .env.example                  # Sample backend env variables
│   ├── package.json
│   ├── server.js                     # Express entry point (/api/health, /api/menu, /api/orders)
│   ├── config/
│   │   └── env.js                    # Loads backend/.env into process.env
│   ├── db/
│   │   ├── schema.sql                # SQLite schema (menu_items, orders, order_layers)
│   │   └── database.js               # Initializes & seeds SQLite (double_good.db)
│   ├── data/
│   │   ├── menu.js                   # Seed data for ingredients, sauces, sides & GST rate
│   │   └── double_good.db            # SQLite database file (auto-created on startup)
│   ├── routes/
│   │   ├── menu.js                   # GET /api/menu
│   │   └── orders.js                 # GET / POST / PATCH /api/orders
│   └── utils/
│       └── orderStore.js             # Transactional SQLite order queries & total calculation
└── frontend/                         # React 19 + Vite + Tailwind CSS + Framer Motion (port 5173)
    ├── .env                          # Local frontend env config (gitignored)
    ├── .env.example                  # Sample frontend env variables
    ├── index.html
    ├── package.json
    ├── vite.config.js                # Proxies /api -> http://localhost:5000
    └── src/
        ├── main.jsx
        ├── index.css                 # Theme tokens, studio backdrop, parchment & receipt styles
        ├── App.jsx                   # Builder state, API sync, header, hero & studio workspace
        ├── data/
        │   └── menuData.js           # Client fallback menu & layer stack metrics
        └── components/
            ├── BrandLogo.jsx         # Bun & Done wordmark & burger doodle SVG
            ├── BurgerBox.jsx         # Closed & open 2.5D isometric takeaway box
            ├── FoodArt.jsx           # Layered burger SVGs, prep trays, sauce bottles, side cups & gloved hand
            ├── IngredientPanel.jsx   # Left 2x4 ingredient prep tray grid
            ├── SauceRack.jsx         # Top-center interactive squeeze bottles
            ├── SidePanel.jsx         # Right "Better together." side selector
            ├── ThermalReceipt.jsx    # Serrated thermal receipt & order confirmation modal
            └── OrderTrackerModal.jsx # Live kitchen queue & 4-stage order tracker
```

---

## Features

- **Closed-Box Hero Intro**: Branded 3D isometric yellow **BUN & DONE** takeaway box with an `"Open the box to start"` CTA.
- **Animated Two-Compartment Box**: Smoothly unfolds into a parchment-lined dual compartment box—left side for building your burger, right side for pairing a side.
- **Layer-by-Layer Burger Builder ("Make it yours.")**:
  - 2×4 prep tray grid featuring **Brioche Buns** (smart Bottom Bun → Top Bun flow), **Smash Patty**, **Smoky Bacon**, **Melted Cheddar**, **Crisp Lettuce**, **Dill Pickles**, **Vine Tomato**, and **Red Onion** priced in **Indian Rupees (`₹`)**.
  - Drag and drop ingredients, sauces, or sides by hand—a gloved hand carries the item across the workspace and drops it into the highlighted box compartment (clicking/tapping also works).
  - Click any layer in the stack to remove it, or use **Undo** / **Reset**.
- **Interactive Squeeze Sauce Rack**:
  - Three branded squeeze bottles (**Tomato Ketchup**, **Classic Mustard**, and **Bun & Done Sauce**) that animate tilting over the burger to deposit a sauce drizzle layer.
- **Side Pairing ("Better together.")**:
  - Choose from **Classic Fries**, **Curly Fries**, or **Crispy Rings** in branded Bun & Done cups.
- **Backend-Backed Receipt, Checkout, Stock & Order Management**:
  - Frontend fetches menu items and live stock counts from `GET /api/menu` (with local fallback).
  - Clicking **Checkout** posts the build to `POST /api/orders`, where the Express backend validates items & available stock, atomically deducts SQLite `menu_items.stock`, computes INR totals & 5% GST, assigns a sequential order number (`#042`, `#043`, ...), and persists the order.
  - Open **Kitchen & Stock** from the header (or **Track Order** after checkout) to view SQLite order totals/revenue, search orders by `#`, advance kitchen status (`Fired` → `Preparing` → `Ready` → `Completed`), cancel & restock active orders, clear completed orders, or adjust/restock item inventory.

---

## API Endpoints (`backend/`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service & SQLite database health check |
| `GET` | `/api/menu` | Reads ingredients, sauces, sides, stock counts, and GST rate from SQLite |
| `PATCH` | `/api/menu/:id/stock` | Updates item stock (`{ stock }` or `{ delta }`) |
| `POST` | `/api/menu/restock-all` | Restores all menu items to default par stock |
| `GET` | `/api/orders` | Lists recent placed orders plus database `stats` (`totalOrders`, `activeOrders`, `completedOrders`, `totalRevenue`) |
| `GET` | `/api/orders/:orderNumber` | Fetches a single order by order number |
| `POST` | `/api/orders` | Validates layers, side & stock, deducts stock atomically, and persists to SQLite |
| `PATCH` | `/api/orders/:orderNumber/status` | Updates order status (`fired`, `preparing`, `ready`, `completed`) |
| `DELETE` | `/api/orders/:orderNumber` | Deletes an order (restoring stock when `restock=true` on active orders) |
| `DELETE` | `/api/orders?scope=completed` | Clears all completed orders from SQLite |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### 1. Start the Backend (`backend/`)

```bash
cd backend
cp .env.example .env   # already pre-created locally
npm install
npm run dev
```

The Express API runs on `http://localhost:5000` (configured via `backend/.env`).

### 2. Start the Frontend (`frontend/`)

In a second terminal:

```bash
cd frontend
cp .env.example .env   # already pre-created locally
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api/*` requests to `VITE_API_TARGET` (`http://localhost:5000`).

### Production Build (`frontend/`)

```bash
cd frontend
npm run build
npm run preview
```
