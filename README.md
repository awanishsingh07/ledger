# Ledger — Finance Dashboard

A clean, interactive personal finance dashboard built with **React + Vite**.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
ledger/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                  # Entry point
    ├── App.jsx                   # Root layout + page routing
    ├── App.module.css
    │
    ├── styles/
    │   └── global.css            # Design tokens (CSS variables), reset, animations
    │
    ├── data/
    │   └── seed.js               # 54 mock transactions + category config
    │
    ├── utils/
    │   └── helpers.js            # fmt(), groupByMonth(), spendingByCategory(), calcSummary()
    │
    ├── context/
    │   └── AppContext.jsx        # Global state: transactions, role, page — with localStorage sync
    │
    ├── hooks/
    │   └── useTransactions.js    # Derived data: summary, monthly, catSpending
    │
    ├── components/
    │   ├── Sidebar.jsx / .module.css     # Nav + role switcher
    │   ├── Topbar.jsx / .module.css      # Header with balance summary + mobile nav
    │   ├── Charts.jsx / .module.css      # LineChart, BarChart, DonutChart (all hand-rolled SVG)
    │   ├── TxModal.jsx / .module.css     # Add / Edit transaction modal
    │   └── UI.jsx / .module.css          # Button, SummaryCard, EmptyState, ProgressBar, TypePill, etc.
    │
    └── pages/
        ├── Dashboard.jsx / .module.css   # Overview: summary cards + 3 charts
        ├── Transactions.jsx / .module.css # Filterable, sortable table + CRUD
        └── Insights.jsx / .module.css    # Analytics: metrics + category/monthly tables
```

---

## ✨ Features

### Dashboard Overview
- 4 summary cards: Total Balance, Income, Expenses, Transaction count
- Line chart — monthly income vs expenses trend with hover tooltips
- Donut chart — spending breakdown by category (hover to inspect)
- Bar chart — grouped monthly comparison

### Transactions
- Sortable table (click any column header to sort asc/desc)
- Search by description or category
- Filter by type (income/expense) and category
- Export filtered results to CSV
- **Admin only:** Add, Edit, Delete transactions via modal forms

### Role-Based UI
Switch roles via the sidebar dropdown (or mobile header):

| Role    | Can do |
|---------|--------|
| Admin   | View + Add + Edit + Delete |
| Viewer  | Read-only; no mutation controls shown |

### Insights
- Top spending category with progress bar
- Savings rate with contextual health label
- Month-over-month expense change
- Average monthly expense
- Full category breakdown table with relative bars
- Month-by-month summary table (income, expense, net)

### State Management
- Global state via React Context (`AppContext`)
- Derived/computed data via a custom hook (`useTransactions`)
- Local filter/sort state stays in the Transactions page component
- All transactions persisted to `localStorage` automatically

---

## 🎨 Design

- **Aesthetic:** Dark luxury — slate/emerald palette
- **Fonts:** Playfair Display (headings) · DM Mono (numbers/data) · DM Sans (body)
- **Charts:** Hand-rolled SVG — zero chart library dependency
- **Styling:** CSS Modules + global CSS variables (no Tailwind, no MUI)
- **Responsive:** Sidebar hides on mobile; icon tab nav appears in header

---

## 🛠 Tech Stack

| Tool | Role |
|------|------|
| React 18 | UI framework |
| Vite 5 | Dev server + bundler |
| CSS Modules | Scoped component styles |
| React Context | Global state management |
| localStorage | Client-side data persistence |
| Hand-rolled SVG | All charts (no charting library) |
