/**
 * =============================================================================
 * TYPE DEFINITIONS FOR EXPENSE TRACKER APPLICATION
 * =============================================================================
 * 
 * This file contains all TypeScript interfaces and types used throughout
 * the Expense Tracker & Budget Dashboard application.
 * 
 * Organization:
 * - Expense-related types
 * - Category definitions
 * - Filter/Sort types
 * - Dashboard/Summary types
 */

/**
 * Available expense categories
 * Each category has a distinct color for visual identification in charts
 */
export type ExpenseCategory = 
  | 'Food'           // Restaurant, groceries, snacks
  | 'Transport'      // Gas, public transit, ride-sharing
  | 'Entertainment'  // Movies, games, streaming services
  | 'Shopping'       // Clothing, electronics, general retail
  | 'Bills'          // Utilities, rent, subscriptions
  | 'Healthcare'     // Medical, pharmacy, insurance
  | 'Education'      // Books, courses, tuition
  | 'Other';         // Miscellaneous expenses

/**
 * Payment methods supported by the application
 */
export type PaymentMethod = 
  | 'Cash'
  | 'Credit Card'
  | 'Debit Card'
  | 'Bank Transfer'
  | 'Digital Wallet';

/**
 * Core Expense interface
 * Represents a single expense record in the system
 */
export interface Expense {
  id: string;               // Unique identifier (UUID)
  amount: number;           // Expense amount in dollars
  category: ExpenseCategory; // Expense category
  date: string;             // ISO date string (YYYY-MM-DD)
  paymentMethod: PaymentMethod; // How the expense was paid
  notes?: string;           // Optional description/notes
  createdAt: string;        // When the record was created
  updatedAt: string;        // When the record was last modified
}

/**
 * Form data for creating/editing expenses
 * Similar to Expense but without auto-generated fields
 */
export interface ExpenseFormData {
  amount: number;
  category: ExpenseCategory;
  date: string;
  paymentMethod: PaymentMethod;
  notes?: string;
}

/**
 * Filter options for expense list
 */
export interface ExpenseFilters {
  category: ExpenseCategory | 'All';  // Filter by category
  dateFrom: string;                    // Start date for range filter
  dateTo: string;                      // End date for range filter
  searchQuery: string;                 // Text search in notes
  paymentMethod: PaymentMethod | 'All'; // Filter by payment method
}

/**
 * Sort configuration for expense list
 */
export interface ExpenseSort {
  field: 'date' | 'amount' | 'category';  // Field to sort by
  direction: 'asc' | 'desc';               // Sort direction
}

/**
 * Monthly budget configuration
 */
export interface Budget {
  total: number;                           // Total monthly budget
  byCategory: Record<ExpenseCategory, number>; // Budget per category
}

/**
 * Category spending summary for dashboard
 */
export interface CategorySummary {
  category: ExpenseCategory;
  amount: number;           // Total spent in category
  percentage: number;       // Percentage of total spending
  budget: number;           // Budget for this category
  budgetUsage: number;      // Percentage of budget used
  color: string;            // Color for charts
}

/**
 * Overall spending summary for dashboard
 */
export interface SpendingSummary {
  totalSpent: number;
  totalBudget: number;
  budgetRemaining: number;
  budgetUsagePercent: number;
  categoryBreakdown: CategorySummary[];
  dailyTrend: DailySpending[];
}

/**
 * Daily spending data point for trend chart
 */
export interface DailySpending {
  date: string;
  amount: number;
}

/**
 * Category color mapping for consistent visual representation
 * 
 * Color Palette:
 * - Soft, muted colors that work well on light gray background
 * - Each color is accessible and distinguishable
 */
export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#4A90A4',        // Teal blue - calm, appetizing
  Transport: '#7B68EE',   // Medium purple - movement, dynamic
  Entertainment: '#FF8C69', // Coral salmon - fun, energetic
  Shopping: '#50C878',    // Emerald green - growth, spending
  Bills: '#6B7280',       // Cool gray - neutral, essential
  Healthcare: '#EE82EE',  // Violet - care, wellness
  Education: '#4169E1',   // Royal blue - knowledge, trust
  Other: '#9CA3AF',       // Light gray - neutral, misc
};

/**
 * All available expense categories as array
 * Used for dropdowns and filters
 */
export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Bills',
  'Healthcare',
  'Education',
  'Other',
];

/**
 * All available payment methods as array
 * Used for dropdowns and filters
 */
export const PAYMENT_METHODS: PaymentMethod[] = [
  'Cash',
  'Credit Card',
  'Debit Card',
  'Bank Transfer',
  'Digital Wallet',
];

/**
 * Default budget values (monthly)
 * Users can customize these in the application
 */
export const DEFAULT_BUDGET: Budget = {
  total: 3000,
  byCategory: {
    Food: 600,
    Transport: 300,
    Entertainment: 200,
    Shopping: 400,
    Bills: 800,
    Healthcare: 200,
    Education: 200,
    Other: 300,
  },
};
