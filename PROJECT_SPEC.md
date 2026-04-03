# Finance Dashboard UI - Project Specification

## Objective
Build a clean, interactive finance dashboard to track financial activity. Focus on UI/UX, code structure, state management, and responsiveness.

## Tech Stack
- Framework: React (Next.js App Router or Vite)
- Styling: Tailwind CSS + Shadcn UI
- State Management: Zustand
- Charts: Recharts
- Icons: Lucide React

## Core Features
1. **Dashboard Overview:** Summary cards (Total Balance, Income, Expenses), Balance Trend Chart (Line/Area), Spending Breakdown (Pie/Donut).
2. **Transactions Section:** Data table with Date, Amount, Category, Type (Income/Expense). Needs search, sorting, and category filtering.
3. **Role-Based UI:** Toggle between "Viewer" (Read-only) and "Admin" (Can add/edit/delete transactions).
4. **Insights:** Dynamically calculated insights (e.g., Highest spending category, Month-over-Month comparison).
5. **State Management:** Zustand store to hold mock transactions, current role, and filter states.

## UX & Polish Requirements (CRITICAL)
- Fully responsive (Mobile, Tablet, Desktop).
- Graceful empty states (when no transactions exist).
- Clean loading states (if simulating data fetch).
- Dark mode support (Bonus).
- Local storage persistence for transactions and theme (Bonus).