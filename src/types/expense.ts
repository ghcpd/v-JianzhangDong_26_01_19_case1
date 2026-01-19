/**
 * Type Definitions for Expense Tracker Application
 * This file contains all TypeScript interfaces and types used throughout the app
 */

/**
 * Expense Category enum
 * Defines all possible categories for expense classification
 */
export type ExpenseCategory = 
  | 'Food' 
  | 'Transport' 
  | 'Entertainment' 
  | 'Shopping' 
  | 'Healthcare' 
  | 'Bills' 
  | 'Other';

/**
 * Payment Method enum
 * Defines different payment methods available
 */
export type PaymentMethod = 
  | 'Cash' 
  | 'Credit Card' 
  | 'Debit Card' 
  | 'Digital Wallet' 
  | 'Bank Transfer';

/**
 * Main Expense interface
 * Represents a single expense record with all its properties
 */
export interface Expense {
  id: string;                      // Unique identifier (UUID or timestamp-based)
  amount: number;                  // Expense amount in currency
  category: ExpenseCategory;       // Category classification
  date: string;                    // Date in ISO format (YYYY-MM-DD)
  paymentMethod: PaymentMethod;    // How the payment was made
  notes?: string;                  // Optional description or notes
  createdAt: string;              // Timestamp when record was created
}

/**
 * Filter options for expense list
 * Used to filter and search through expenses
 */
export interface ExpenseFilters {
  category?: ExpenseCategory | 'All';  // Filter by category
  startDate?: string;                  // Start date for date range filter
  endDate?: string;                    // End date for date range filter
  searchTerm?: string;                 // Keyword search in notes
}

/**
 * Statistics for dashboard display
 * Aggregated data for visual insights
 */
export interface ExpenseStats {
  totalSpending: number;              // Total amount spent
  categoryBreakdown: CategoryTotal[]; // Spending per category
  monthlySpending: MonthlyTotal[];    // Spending per month
  budgetUsage: number;                // Percentage of budget used
}

/**
 * Category total for pie chart
 */
export interface CategoryTotal {
  category: ExpenseCategory;
  total: number;
  percentage: number;
}

/**
 * Monthly total for trend chart
 */
export interface MonthlyTotal {
  month: string;      // Format: "Jan 2026"
  total: number;
}
