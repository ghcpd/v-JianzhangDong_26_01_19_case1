# Personal Expense Tracker & Budget Dashboard

A modern, responsive React TypeScript application for tracking personal expenses, managing budgets, and visualizing spending patterns.

![Expense Tracker Dashboard](https://via.placeholder.com/800x400?text=Expense+Tracker+Dashboard)

## 🌟 Project Overview

### Real-World Use Case

This application addresses the common need for personal financial management. Users can:

- **Track daily expenses** with detailed categorization
- **Set and monitor monthly budgets** by category
- **Visualize spending patterns** through interactive charts
- **Search and filter expenses** for easy analysis
- **Gain financial insights** to make better spending decisions

Whether you're trying to save money, understand your spending habits, or simply keep better financial records, this expense tracker provides an intuitive and visually appealing solution.

## ✨ Features

### 1. Add an Expense
Users can add new expenses with comprehensive details:
- **Amount**: Dollar amount with decimal precision
- **Category**: Choose from 8 predefined categories (Food, Transport, Entertainment, Shopping, Bills, Healthcare, Education, Other)
- **Date**: Select any date using a date picker
- **Payment Method**: Track how you paid (Cash, Credit Card, Debit Card, Bank Transfer, Digital Wallet)
- **Notes**: Optional field for additional details

**Implementation**: The `ExpenseForm` component uses controlled inputs with React state. Form validation ensures required fields are filled. The expense is stored via the `ExpenseContext` which persists to localStorage.

### 2. Edit Expense Records
Users can modify any existing expense entry:
- Click the edit (pencil) icon on any expense row
- The same form opens pre-populated with current values
- Make changes and save

**Implementation**: Edit functionality reuses the `ExpenseForm` component with `initialData` prop. The `editExpense` action in context updates the expense and sets a new `updatedAt` timestamp.

### 3. Delete an Expense
Users can remove expenses with safety confirmation:
- Click the delete (trash) icon on any expense row
- A confirmation dialog appears with clear warning message
- Confirm to delete or cancel to keep

**Implementation**: The `ConfirmDialog` component provides a reusable confirmation pattern. Deletion is only executed after explicit user confirmation, preventing accidental data loss.

### 4. Expense List & Filters
A comprehensive list view with powerful filtering:
- **Table view** with sortable columns (Date, Category, Amount)
- **Category filter** dropdown
- **Payment method filter** dropdown
- **Date range filter** (from/to date pickers)
- **Keyword search** in notes
- **Clear filters** button to reset

**Implementation**: The `ExpenseList` component uses `useMemo` for efficient filtering and sorting. Filters are stored in component state and applied in sequence. The table is responsive and transforms to a card layout on mobile.

### 5. Spending Summary Dashboard
Visual insights into your finances:
- **Total Spent Card**: Shows spending with progress bar against budget
- **Budget Remaining Card**: Displays remaining budget (or overage in red)
- **Transactions Count**: Total number of recorded expenses
- **Pie Chart**: Category breakdown with percentages
- **Trend Chart**: 14-day spending visualization with area chart
- **Category Budget Bars**: Per-category spending vs budget progress

**Implementation**: The `Dashboard` component uses Recharts library for visualizations. Summary data is computed from expenses using `useMemo`. Colors are consistent across all category representations.

## 🎨 Design System

### Color Palette
| Purpose | Color | Hex Code |
|---------|-------|----------|
| Background | Light Gray | `#F3F4F6` |
| Surface | White | `#FFFFFF` |
| Primary | Teal Blue | `#4A90A4` |
| Text Primary | Dark Gray | `#1F2937` |
| Text Secondary | Medium Gray | `#6B7280` |
| Success | Green | `#10B981` |
| Warning | Amber | `#F59E0B` |
| Error | Red | `#EF4444` |

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: 600-700 weight
- **Body**: 400 weight
- **Labels**: 500 weight

### Spacing
- Base unit: 4px
- Card padding: 24px
- Section gaps: 24px
- Border radius: 8-16px

### Category Colors
| Category | Color | Hex |
|----------|-------|-----|
| Food | Teal Blue | `#4A90A4` |
| Transport | Purple | `#7B68EE` |
| Entertainment | Coral | `#FF8C69` |
| Shopping | Green | `#50C878` |
| Bills | Gray | `#6B7280` |
| Healthcare | Violet | `#EE82EE` |
| Education | Royal Blue | `#4169E1` |
| Other | Light Gray | `#9CA3AF` |

## 🚀 Getting Started

### Prerequisites

- **Node.js** version 16.x or higher
- **npm** (comes with Node.js)

To check if you have Node.js installed:
```bash
node --version
npm --version
```

If not installed, download from [https://nodejs.org/](https://nodejs.org/)

### Quick Start (Windows)

1. **Double-click `start.bat`**
   
   The script will:
   - Check for Node.js installation
   - Install dependencies (first run only)
   - Start the development server
   - Open your default browser to http://localhost:3000

That's it! No additional configuration required.

### Manual Start

If you prefer to run commands manually:

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 📁 Project Structure

```
expense-tracker-dashboard/
├── public/
│   └── index.html          # HTML template with Google Fonts
├── src/
│   ├── components/
│   │   ├── ConfirmDialog.tsx   # Reusable confirmation modal
│   │   ├── ConfirmDialog.css
│   │   ├── Dashboard.tsx       # Summary cards and charts
│   │   ├── Dashboard.css
│   │   ├── ExpenseForm.tsx     # Add/Edit expense form
│   │   ├── ExpenseForm.css
│   │   ├── ExpenseList.tsx     # Filterable expense table
│   │   ├── ExpenseList.css
│   │   ├── Modal.tsx           # Reusable modal container
│   │   └── Modal.css
│   ├── context/
│   │   └── ExpenseContext.tsx  # Global state management
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── App.tsx                 # Main app component
│   ├── App.css                 # Global styles with design docs
│   ├── index.tsx               # React entry point
│   └── react-app-env.d.ts      # TypeScript declarations
├── package.json
├── tsconfig.json
├── start.bat                   # Windows startup script
└── README.md
```

## 🛠️ Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Recharts** - Charting library
- **UUID** - Unique ID generation
- **CSS3** - Styling with CSS variables
- **LocalStorage** - Data persistence

## 📱 Responsive Design

The application is fully responsive:
- **Desktop**: Full table view with side-by-side charts
- **Tablet**: Adjusted layouts with some columns hidden
- **Mobile**: Card-based expense view, stacked charts, touch-friendly buttons

## 💾 Data Persistence

Expenses and budget settings are automatically saved to browser localStorage. Data persists between sessions. Sample data is generated on first load for demonstration purposes.

## 🔧 Customization

### Modifying Budget Defaults
Edit `src/types/index.ts` and update the `DEFAULT_BUDGET` constant:

```typescript
export const DEFAULT_BUDGET: Budget = {
  total: 3000,  // Change total monthly budget
  byCategory: {
    Food: 600,
    Transport: 300,
    // ... modify as needed
  },
};
```

### Adding New Categories
1. Add to the `ExpenseCategory` type in `src/types/index.ts`
2. Add color to `CATEGORY_COLORS` mapping
3. Add to `EXPENSE_CATEGORIES` array
4. Add default budget in `DEFAULT_BUDGET.byCategory`

## 📄 License

This project is created for demonstration purposes.

## 🙏 Acknowledgments

- [Inter Font](https://fonts.google.com/specimen/Inter) - Clean, modern typography
- [Recharts](https://recharts.org/) - Composable charting library
- [Create React App](https://create-react-app.dev/) - React project bootstrapping
