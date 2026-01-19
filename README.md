# 💰 Personal Expense Tracker & Budget Dashboard

A comprehensive web application for tracking personal expenses, managing budgets, and gaining financial insights through interactive visualizations.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3.2-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Design System](#design-system)
- [Data Persistence](#data-persistence)
- [Browser Compatibility](#browser-compatibility)

---

## 🎯 Overview

The Personal Expense Tracker is a modern, user-friendly web application designed to help individuals manage their daily expenses, categorize spending, set monthly budgets, and visualize financial patterns. Built with React and TypeScript, it provides a clean, intuitive interface for financial management.

### Real-World Use Case

This application solves common personal finance challenges:
- **Track Daily Spending**: Record every expense with detailed information
- **Categorize Transactions**: Organize expenses by type (Food, Transport, Entertainment, etc.)
- **Budget Monitoring**: Set monthly budgets and track spending progress
- **Visual Insights**: Understand spending patterns through interactive charts
- **Data Persistence**: All data is saved locally in your browser

---

## ✨ Features

### 1. **Add an Expense** ➕

Users can create new expense records with comprehensive details:

- **Amount**: Dollar amount spent (validated for positive numbers)
- **Category**: Choose from 7 categories:
  - 🍔 Food
  - 🚗 Transport
  - 🎬 Entertainment
  - 🛍️ Shopping
  - ⚕️ Healthcare
  - 📄 Bills
  - 📦 Other
- **Date**: Select transaction date (with date picker)
- **Payment Method**: Track how payment was made:
  - 💵 Cash
  - 💳 Credit Card
  - 💳 Debit Card
  - 📱 Digital Wallet
  - 🏦 Bank Transfer
- **Notes**: Optional field for additional details (up to 200 characters)

**Implementation Details**:
- Form validation prevents invalid entries
- Default date is set to today
- Real-time character count for notes field
- Responsive design adapts to mobile screens

---

### 2. **Edit Expense Records** ✏️

Modify existing expense entries with ease:

- Click the edit button (✏️) on any expense in the list
- Form auto-populates with existing data
- Update any field (amount, category, date, payment method, notes)
- Changes are saved immediately
- Cancel button returns to list without saving

**Implementation Details**:
- State management tracks currently editing expense
- Form switches between "Add" and "Edit" modes dynamically
- Confirmation message shown after successful update

---

### 3. **Delete an Expense** 🗑️

Remove unwanted expense records safely:

- Click the delete button (🗑️) on any expense
- Confirmation dialog shows expense details before deletion
- Requires explicit user confirmation to prevent accidents
- Immediate removal from list after confirmation

**Implementation Details**:
- Two-step deletion process (button click + confirmation)
- Confirmation dialog displays expense details for verification
- Uses native browser confirm dialog for compatibility

---

### 4. **Expense List & Filters** 📝

Comprehensive view of all expenses with powerful filtering:

**List Features**:
- Clean table layout with alternating row colors
- Sortable by date (newest first by default)
- Responsive design converts to card view on mobile
- Shows transaction count

**Filter Options**:
- **Category Filter**: View expenses from specific categories or all
- **Date Range**: Filter by start date and/or end date
- **Keyword Search**: Search through notes, categories, and payment methods
- **Clear Filters**: One-click reset to show all expenses

**Implementation Details**:
- Real-time filtering without page reload
- Filters work in combination (AND logic)
- Shows count of filtered results vs total
- Memoized filtering for performance optimization
- Responsive table converts to cards on screens < 768px

---

### 5. **Spending Summary Dashboard** 📊

Visual analytics and insights dashboard:

**Summary Cards**:
- 💰 **Total Spending**: Sum of all expenses
- 🎯 **Monthly Budget**: User-defined budget target
- 📈 **Budget Usage**: Percentage with color-coded status
  - Green: < 80% (safe)
  - Yellow: 80-100% (warning)
  - Red: > 100% (over budget)
- 📝 **Transaction Count**: Total number of expenses

**Visual Charts**:

1. **Category Breakdown (Pie Chart)**:
   - Shows spending distribution across categories
   - Color-coded slices with distinct colors for each category
   - Interactive tooltips show exact amounts
   - Legend displays percentages and dollar amounts
   - Empty state message when no data

2. **Monthly Spending Trend (Line Chart)**:
   - Tracks spending over time by month
   - Smooth line graph with data points
   - Hover for detailed monthly totals
   - Helps identify spending patterns and trends
   - Empty state message when no data

**Implementation Details**:
- Uses Recharts library for interactive visualizations
- Responsive charts scale to container width
- Real-time updates when expenses change
- Calculations memoized for performance
- Custom color palette for visual appeal

---

## 🛠 Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2.0 | UI framework for component-based architecture |
| **TypeScript** | 5.3.2 | Type safety and enhanced developer experience |
| **Recharts** | 2.10.3 | Interactive charts and data visualization |
| **React Scripts** | 5.0.1 | Build tooling and development server |
| **CSS3** | - | Custom styling with modern features |

### Why These Technologies?

- **React**: Industry-standard library with excellent performance and ecosystem
- **TypeScript**: Catches errors early, improves code maintainability
- **Recharts**: Easy-to-use, responsive charts built specifically for React
- **CSS3**: Direct styling control for custom design without framework overhead

---

## 📁 Project Structure

```
expense-tracker/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # React components
│   │   ├── Dashboard.tsx       # Summary dashboard with charts
│   │   ├── Dashboard.css       # Dashboard styles
│   │   ├── AddExpense.tsx      # Add/Edit expense form
│   │   ├── AddExpense.css      # Form styles
│   │   ├── ExpenseList.tsx     # Expense list with filters
│   │   └── ExpenseList.css     # List and table styles
│   ├── types/
│   │   └── expense.ts          # TypeScript type definitions
│   ├── App.tsx                 # Main application component
│   ├── App.css                 # Global app styles
│   ├── index.tsx               # React entry point
│   └── index.css               # Base CSS reset
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── start.bat                   # Windows startup script
└── README.md                   # This file
```

### Component Architecture

```
App (Root)
├── Header (Budget, Clear Data)
├── Navigation Tabs
└── Content Area
    ├── Dashboard (Tab 1)
    │   ├── Summary Cards
    │   └── Charts
    ├── AddExpense (Tab 2)
    │   └── Form
    └── ExpenseList (Tab 3)
        ├── Filters
        └── Table/Cards
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)
- **Windows OS** (for using start.bat)

### Installation

1. **Download Node.js** (if not already installed):
   - Visit: https://nodejs.org/
   - Download the LTS (Long Term Support) version
   - Run the installer and follow the prompts

2. **Verify Installation**:
   Open Command Prompt and run:
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers for both.

3. **Navigate to Project Directory**:
   ```bash
   cd path\to\expense-tracker
   ```

### Quick Start with start.bat

**Option 1: Double-Click Method**
1. Locate `start.bat` in the project folder
2. Double-click the file
3. The application will automatically:
   - Check for Node.js
   - Install dependencies (first run only)
   - Start the development server
   - Open in your default browser at http://localhost:3000

**Option 2: Command Line Method**
```bash
start.bat
```

### Manual Start (Alternative)

If you prefer not to use start.bat:

```bash
# Install dependencies (first time only)
npm install

# Start the development server
npm start
```

The application will open at http://localhost:3000

---

## 📖 Usage Guide

### First Time Setup

1. **Start the Application**: Run `start.bat`
2. **Sample Data Loaded**: The app comes with sample expenses for demonstration
3. **Set Your Budget**: Click "🎯 Budget: $2000" in the header to set your monthly budget

### Adding Your First Expense

1. Click "➕ Add Expense" tab
2. Fill in the form:
   - Amount: Enter the dollar amount
   - Category: Select from dropdown
   - Date: Pick the transaction date
   - Payment Method: Select how you paid
   - Notes: Add optional details
3. Click "Add Expense" button
4. You'll be redirected to the Expense List

### Viewing Your Dashboard

1. Click "📊 Dashboard" tab
2. Review your summary cards:
   - Check total spending
   - Monitor budget usage
3. Analyze charts:
   - See which categories consume most money
   - Track spending trends over months

### Filtering Expenses

1. Go to "📝 Expense List" tab
2. Use filters at the top:
   - Select a category from dropdown
   - Set date range with start/end dates
   - Type keywords in search box
3. Filters apply instantly
4. Click "Clear Filters" to reset

### Editing an Expense

1. Find the expense in the list
2. Click the ✏️ (Edit) button
3. Modify fields in the form
4. Click "Update Expense"

### Deleting an Expense

1. Find the expense in the list
2. Click the 🗑️ (Delete) button
3. Confirm deletion in the popup dialog

### Clearing All Data

1. Click "🗑️ Clear All" in the header
2. Confirm the action
3. All expenses will be removed (budget remains)

---

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
Primary Blue:     #4A90E2  /* Buttons, accents, charts */
Dark Blue:        #357ABD  /* Gradients, hover states */

/* Background Colors */
Light Gray:       #F5F7FA  /* Main background */
Light Blue Gray:  #E8EDF2  /* Gradient background */
White:            #FFFFFF  /* Cards, forms */

/* Text Colors */
Primary Text:     #2C3E50  /* Headings, body text */
Secondary Text:   #7F8C8D  /* Labels, subtitles */
Light Text:       #95A5A6  /* Placeholders, disabled */

/* Accent Colors */
Success Green:    #27AE60  /* Safe budget status */
Warning Yellow:   #F39C12  /* Warning budget status */
Danger Red:       #E74C3C  /* Over budget, delete */

/* Category Colors (Pie Chart) */
Food:            #FF6B6B  /* Coral red */
Transport:       #4ECDC4  /* Turquoise */
Entertainment:   #FFE66D  /* Sunny yellow */
Shopping:        #A8E6CF  /* Mint green */
Healthcare:      #FF8B94  /* Pink */
Bills:           #C7CEEA  /* Lavender */
Other:           #B4B4B4  /* Gray */
```

### Typography

```css
/* Font Family */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
             'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 
             'Fira Sans', 'Droid Sans', 'Helvetica Neue', 
             sans-serif;

/* Font Sizes */
Headings (H1):    32px (mobile: 24px)
Headings (H2):    24px (mobile: 20px)
Headings (H3):    18px
Body Text:        14-16px
Small Text:       12-13px

/* Font Weights */
Bold:             700
Semi-Bold:        600
Regular:          400
```

### Spacing System

```css
/* Consistent spacing based on 4px grid */
Extra Small:      4px
Small:            8px
Medium:           16px
Large:            24px
Extra Large:      32px

/* Component Padding */
Cards:            32px (mobile: 20px)
Forms:            20px
Tables:           14px
Buttons:          12px 24px
```

### Border Radius

```css
/* Rounded corners for modern look */
Small:            6px   /* Buttons, inputs */
Medium:           8px   /* Smaller cards */
Large:            12px  /* Main cards */
Pill:             20px  /* Badges, tags */
```

### Shadows

```css
/* Subtle depth with box shadows */
Light:   0 2px 4px rgba(0, 0, 0, 0.05)
Medium:  0 2px 8px rgba(0, 0, 0, 0.08)
Strong:  0 4px 16px rgba(0, 0, 0, 0.12)
Modal:   0 4px 20px rgba(0, 0, 0, 0.2)
```

### Responsive Breakpoints

```css
/* Mobile-first approach */
Mobile:    < 768px  /* Single column, stacked layout */
Tablet:    768px+   /* Multi-column, grid layout */
Desktop:   1200px+  /* Maximum content width */
```

### Animations

```css
/* Smooth transitions */
Standard:    0.2s ease
Fade In:     0.3s ease-in
Slide Up:    0.3s ease-out

/* Hover effects */
- Transform: translateY(-2px)
- Shadow enhancement
- Color brightness increase
```

---

## 💾 Data Persistence

### Local Storage

All expense data is automatically saved to your browser's localStorage:

- **Storage Key**: `expenses`
- **Format**: JSON array of expense objects
- **Automatic**: Saves on every change
- **Capacity**: ~5-10MB per domain (plenty for thousands of expenses)

### Data Structure

```typescript
{
  id: "1642589234567",           // Unique timestamp-based ID
  amount: 45.50,                 // Dollar amount
  category: "Food",              // Category name
  date: "2026-01-15",           // ISO date format
  paymentMethod: "Credit Card",  // Payment type
  notes: "Grocery shopping",     // Optional description
  createdAt: "2026-01-15T10:30:00.000Z"  // ISO timestamp
}
```

### Budget Storage

- **Storage Key**: `monthlyBudget`
- **Format**: String representation of number
- **Default**: 2000

### Data Management

- **Clear Data**: Use "Clear All" button to delete all expenses
- **Backup**: No automatic cloud backup (local only)
- **Export/Import**: Not currently implemented (future feature)

### Browser Compatibility Notes

- localStorage works in all modern browsers
- Private/Incognito mode may have limited storage
- Data persists until manually cleared or browser cache cleared

---

## 🌐 Browser Compatibility

### Fully Supported Browsers

- ✅ Google Chrome (90+)
- ✅ Microsoft Edge (90+)
- ✅ Mozilla Firefox (88+)
- ✅ Safari (14+)
- ✅ Opera (75+)

### Required Browser Features

- ES6+ JavaScript support
- localStorage API
- CSS Grid and Flexbox
- SVG support (for charts)

### Mobile Browsers

- ✅ Chrome Mobile
- ✅ Safari iOS
- ✅ Firefox Mobile
- ✅ Samsung Internet

---

## 🎓 Educational Notes

### Component Design Patterns

This project demonstrates several React best practices:

1. **Component Composition**: Breaking UI into reusable pieces
2. **Props & State Management**: Data flow from parent to child
3. **Controlled Components**: Form inputs controlled by React state
4. **Conditional Rendering**: Showing different UIs based on state
5. **Event Handling**: User interactions trigger state updates
6. **Side Effects**: useEffect for localStorage synchronization
7. **Memoization**: useMemo for performance optimization

### TypeScript Benefits

- **Type Safety**: Catch errors before runtime
- **IntelliSense**: Better autocomplete in editors
- **Documentation**: Types serve as inline documentation
- **Refactoring**: Safer code changes across the project

### CSS Architecture

- **Component-Scoped Styles**: Each component has its own CSS file
- **BEM-like Naming**: Clear, descriptive class names
- **Mobile-First**: Design for small screens first, enhance for larger
- **CSS Grid & Flexbox**: Modern layout techniques
- **Custom Properties**: Could be enhanced with CSS variables

---

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Start development server (port 3000)
npm start

# Build for production
npm build

# Run tests (if any)
npm test

# Eject from Create React App (irreversible!)
npm run eject
```

---

## 📝 Future Enhancements

Potential features for future versions:

- [ ] Data export to CSV/Excel
- [ ] Data import from files
- [ ] Multiple budget categories
- [ ] Recurring expenses
- [ ] Income tracking
- [ ] Savings goals
- [ ] Dark mode theme
- [ ] Cloud sync (Firebase/Supabase)
- [ ] Mobile app (React Native)
- [ ] Receipt photo uploads
- [ ] Custom categories
- [ ] Multi-currency support
- [ ] Expense tags
- [ ] Advanced analytics
- [ ] Budget alerts/notifications

---

## 🐛 Troubleshooting

### Application Won't Start

**Issue**: start.bat shows Node.js not found
- **Solution**: Install Node.js from https://nodejs.org/

**Issue**: npm install fails
- **Solution**: Check internet connection, try: `npm cache clean --force`

**Issue**: Port 3000 already in use
- **Solution**: Close other apps using port 3000, or change port in start.bat

### Display Issues

**Issue**: Charts not showing
- **Solution**: Check browser console for errors, ensure recharts installed

**Issue**: Styles look broken
- **Solution**: Hard refresh browser (Ctrl+F5), clear cache

### Data Issues

**Issue**: Expenses disappear after refresh
- **Solution**: Check if browser allows localStorage, disable private mode

**Issue**: Can't delete expenses
- **Solution**: Check browser console, ensure JavaScript enabled

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👤 Author

Created as a demonstration project for personal finance management.

---

## 🙏 Acknowledgments

- **React Team**: For the amazing framework
- **Recharts**: For beautiful, easy-to-use charts
- **TypeScript Team**: For making JavaScript better
- **Open Source Community**: For inspiration and resources

---

## 📞 Support

If you encounter issues:

1. Check the Troubleshooting section above
2. Verify all prerequisites are installed correctly
3. Check browser console for error messages
4. Ensure localStorage is enabled in browser settings

---

**Happy Expense Tracking! 💰📊**
