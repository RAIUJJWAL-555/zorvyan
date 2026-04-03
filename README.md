# 💸 Zoryan — Finance Dashboard

A modern, fully-featured **Finance Dashboard** built with React and Tailwind CSS. Track income, expenses, view insights, and manage transactions — all in a beautiful, responsive UI with dark mode support.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-Charts-ff7300)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ✨ Features

### 📊 Dashboard Overview
- **Summary Cards** showing Total Balance, Total Income, Total Expenses (with animated counters!)
- **Area Chart** showing monthly balance and income trends
- **Donut Chart** showing spending breakdown by category

### 📋 Transactions
- Sortable, filterable transaction table
- **Search** by description
- **Filter** by type (Income / Expense / All) and category
- **Sort** by date or amount
- **Add**, **Edit**, **Delete** transactions (Admin only)
- **Export to CSV** — download your transactions anytime

### 🔐 Role-Based UI
- **Two roles**: `Admin` and `Viewer`
- Switch roles using the dropdown in the navbar
- **Viewer**: Can only view data — no add/edit/delete buttons
- **Admin**: Full access to add, edit, and delete transactions

### 💡 Insights Page
- Highest spending category
- Month with highest expenses
- Month with highest income
- Total savings (Income − Expenses)
- Monthly comparison bar chart (Income vs Expenses side by side)

### 🌙 Dark Mode
- Toggle between light and dark themes
- Persisted in `localStorage`

### 🎬 Animations
- Smooth page transitions using Framer Motion
- Animated number counters on summary cards
- Modal enter/exit animations

---

## 🧑‍💻 How to Switch Roles

1. Look at the **navbar** (top-right area)
2. Click the **role dropdown** (shows "Admin" or "Viewer")
3. Select your desired role
4. The UI updates instantly — Admin sees action buttons, Viewer does not

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Navigation bar with role switcher & dark mode
│   ├── SummaryCards.jsx         # Balance, Income, Expenses cards
│   ├── TransactionTable.jsx     # Filterable, sortable transaction table
│   ├── TransactionModal.jsx     # Add/Edit transaction form modal
│   └── Charts/
│       ├── LineChart.jsx        # Monthly balance area chart
│       ├── PieChart.jsx         # Spending by category donut chart
│       └── BarChart.jsx         # Income vs Expenses bar chart
├── pages/
│   ├── Dashboard.jsx            # Dashboard overview page
│   ├── Transactions.jsx         # Transaction management page
│   └── Insights.jsx             # Financial insights page
├── context/
│   └── AppContext.jsx           # Global state (Context API)
├── data/
│   └── mockData.js              # 21 pre-populated transactions
├── App.jsx                      # Routes & layout
├── main.jsx                     # Entry point
└── index.css                    # Tailwind directives & CSS variables
```

---

## 🛠️ Tech Stack

| Technology       | Purpose                          |
|-----------------|----------------------------------|
| **React 18**     | UI library (with hooks)          |
| **Tailwind CSS 3** | Utility-first CSS styling      |
| **Recharts**     | Charts (Area, Pie, Bar)          |
| **Framer Motion** | Page & modal animations         |
| **React Router** | Client-side routing              |
| **Lucide React** | Beautiful, consistent icons      |
| **Context API**  | Global state management          |
| **localStorage** | Data persistence across sessions |
| **date-fns**     | Date formatting for mock data    |
| **uuid**         | Unique IDs for new transactions  |

---

## 📝 Mock Data

The app comes pre-loaded with **21 transactions** spanning the last ~4 months across categories like:
- 🍔 Food, 🚗 Transport, 🛍️ Shopping
- 💰 Salary, 💼 Freelance
- 💡 Utilities, 🎬 Entertainment, 🏥 Health

---

## 📦 Optional Enhancements (Included!)

- ✅ Export transactions as CSV
- ✅ localStorage persistence
- ✅ Animated number counters on summary cards
- ✅ Framer Motion page transitions
- ✅ Dark mode toggle
- ✅ Responsive (mobile + desktop)
- ✅ Glassmorphism UI panels
- ✅ Empty state UI when no transactions match filters

---

Made with ❤️ using React + Tailwind CSS
