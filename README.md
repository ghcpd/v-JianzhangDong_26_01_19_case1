# Expense Tracker & Budget Dashboard

A focused React + TypeScript UI that lets someone log daily expenses, edit or delete entries, filter/search them, and view budget usage with lightweight visualizations.

## Real-world use case
Track personal spending in one place: capture each purchase with category, payment method, and date; stay aligned to a monthly budget; quickly see where money goes via breakdowns and trends.

## Features
- **Add an expense**: Form captures amount, category, date, payment method, and notes. Implemented in [src/components/ExpenseForm.tsx](src/components/ExpenseForm.tsx) and wired in [src/App.tsx](src/App.tsx).
- **Edit expense records**: Selecting an entry loads it back into the form for updates; state managed in [src/App.tsx](src/App.tsx).
- **Delete an expense**: Action triggers a confirmation dialog before removal, see [src/components/ConfirmationDialog.tsx](src/components/ConfirmationDialog.tsx) and [src/App.tsx](src/App.tsx).
- **Expense list & filters**: Table with sort options, category/date range filters, and keyword search over notes in [src/components/FiltersBar.tsx](src/components/FiltersBar.tsx) and [src/components/ExpenseTable.tsx](src/components/ExpenseTable.tsx).
- **Spending summary dashboard**: Cards, category breakdown bars, and a simple trend area chart in [src/components/StatsCards.tsx](src/components/StatsCards.tsx), [src/components/CategoryChart.tsx](src/components/CategoryChart.tsx), and [src/components/TrendChart.tsx](src/components/TrendChart.tsx).

## Getting started (Windows, one-click)
1. Install Node.js 18+ (or 16+ with npm 8+) if not already available.
2. Double-click [start.bat](start.bat) **or** run it from a terminal to install dependencies (first run) and start the dev server on `http://localhost:5173`, opening your browser automatically.
3. To stop the server, close the terminal window.

## Design system notes
- **Font**: Space Grotesk (geometric, friendly) pulled via Google Fonts; fallback Segoe UI for Windows. Defined in [src/index.css](src/index.css).
- **Palette**: Light gray background `#f5f6f8`, white panels, text `#1f2430`, accents `#6c7ae0`, `#7ad1c7`, `#f2a66f`; borders `#e3e6ec`. See [src/index.css](src/index.css).
- **Layout & spacing**: 14px radii, 16–24px spacing, soft shadows for depth; responsive grids for cards, filters, and charts in [src/index.css](src/index.css).

## Project structure
- [src/App.tsx](src/App.tsx): Feature orchestration, data state, filters, charts, and dialog wiring.
- [src/components](src/components): Reusable UI pieces (form, table, filters, stats cards, charts, confirmation dialog).
- [src/types.ts](src/types.ts): Shared types for expenses, categories, and filters.
- [src/index.css](src/index.css): Global theme tokens, layout primitives, and component styling.

## Notes for reviewers
- Data is client-side only for this UI sample; persistence can be added later.
- Charts are lightweight SVG/HMTL (no heavy chart libraries) to keep the demo fast and dependency-light.
- Budget threshold is set at `$2,200` in [src/App.tsx](src/App.tsx); tweak as needed.
