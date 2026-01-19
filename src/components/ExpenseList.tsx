/**
 * ExpenseList Component
 * 
 * Displays all expenses with filtering and search capabilities
 * Features:
 * - Table/List view of all expenses
 * - Filter by category
 * - Date range filter
 * - Keyword search in notes
 * - Sort by date (newest first)
 * - Edit and Delete actions
 * - Confirmation dialog for deletion
 * 
 * Design Notes:
 * - Clean table layout with alternating row colors
 * - Filter bar with dropdowns and search input
 * - Action buttons (Edit: blue, Delete: red)
 * - Responsive: converts to cards on mobile
 */

import React, { useState, useMemo } from 'react';
import { Expense, ExpenseCategory } from '../types/expense';
import './ExpenseList.css';

interface ExpenseListProps {
  expenses: Expense[];
  onEditExpense: (expense: Expense) => void;
  onDeleteExpense: (id: string) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  onEditExpense,
  onDeleteExpense
}) => {
  // Filter states
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Available categories for filter
  const categories: ExpenseCategory[] = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Healthcare', 'Bills', 'Other'];

  // Category emoji mapping for visual appeal
  const categoryEmojis: { [key: string]: string } = {
    'Food': '🍔',
    'Transport': '🚗',
    'Entertainment': '🎬',
    'Shopping': '🛍️',
    'Healthcare': '⚕️',
    'Bills': '📄',
    'Other': '📦'
  };

  // Payment method emoji mapping
  const paymentEmojis: { [key: string]: string } = {
    'Cash': '💵',
    'Credit Card': '💳',
    'Debit Card': '💳',
    'Digital Wallet': '📱',
    'Bank Transfer': '🏦'
  };

  // Filter and sort expenses
  const filteredExpenses = useMemo(() => {
    let result = [...expenses];

    // Filter by category
    if (categoryFilter !== 'All') {
      result = result.filter(expense => expense.category === categoryFilter);
    }

    // Filter by date range
    if (startDate) {
      result = result.filter(expense => expense.date >= startDate);
    }
    if (endDate) {
      result = result.filter(expense => expense.date <= endDate);
    }

    // Filter by search term (in notes)
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(expense => 
        expense.notes?.toLowerCase().includes(term) ||
        expense.category.toLowerCase().includes(term) ||
        expense.paymentMethod.toLowerCase().includes(term)
      );
    }

    // Sort by date (newest first)
    result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return result;
  }, [expenses, categoryFilter, startDate, endDate, searchTerm]);

  // Handle delete with confirmation
  const handleDelete = (expense: Expense) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete this expense?\n\n` +
      `Amount: $${expense.amount}\n` +
      `Category: ${expense.category}\n` +
      `Date: ${formatDate(expense.date)}`
    );

    if (confirmed) {
      onDeleteExpense(expense.id);
    }
  };

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setCategoryFilter('All');
    setStartDate('');
    setEndDate('');
    setSearchTerm('');
  };

  return (
    <div className="expense-list-container">
      <div className="expense-list-card">
        <h2 className="list-title">💼 Expense Records</h2>

        {/* Filters Section */}
        <div className="filters-section">
          {/* Category Filter */}
          <div className="filter-group">
            <label htmlFor="category-filter" className="filter-label">Category</label>
            <select
              id="category-filter"
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{categoryEmojis[cat]} {cat}</option>
              ))}
            </select>
          </div>

          {/* Date Range Filters */}
          <div className="filter-group">
            <label htmlFor="start-date" className="filter-label">From Date</label>
            <input
              type="date"
              id="start-date"
              className="filter-input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="end-date" className="filter-label">To Date</label>
            <input
              type="date"
              id="end-date"
              className="filter-input"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          {/* Search Input */}
          <div className="filter-group search-group">
            <label htmlFor="search" className="filter-label">Search</label>
            <input
              type="text"
              id="search"
              className="filter-input"
              placeholder="Search notes, category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Clear Filters Button */}
          <button className="btn-clear-filters" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>

        {/* Results Count */}
        <div className="results-info">
          Showing {filteredExpenses.length} of {expenses.length} expenses
        </div>

        {/* Expense Table */}
        {filteredExpenses.length > 0 ? (
          <div className="table-wrapper">
            <table className="expense-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map((expense) => (
                  <tr key={expense.id} className="expense-row">
                    <td data-label="Date">{formatDate(expense.date)}</td>
                    <td data-label="Category">
                      <span className="category-badge">
                        {categoryEmojis[expense.category]} {expense.category}
                      </span>
                    </td>
                    <td data-label="Amount" className="amount-cell">
                      ${expense.amount.toFixed(2)}
                    </td>
                    <td data-label="Payment">
                      {paymentEmojis[expense.paymentMethod]} {expense.paymentMethod}
                    </td>
                    <td data-label="Notes" className="notes-cell">
                      {expense.notes || <span className="no-notes">—</span>}
                    </td>
                    <td data-label="Actions" className="actions-cell">
                      <button
                        className="btn-action btn-edit"
                        onClick={() => onEditExpense(expense)}
                        title="Edit expense"
                      >
                        ✏️
                      </button>
                      <button
                        className="btn-action btn-delete"
                        onClick={() => handleDelete(expense)}
                        title="Delete expense"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="no-expenses">
            <div className="no-expenses-icon">📭</div>
            <p className="no-expenses-text">
              {expenses.length === 0 
                ? 'No expenses recorded yet. Add your first expense to get started!' 
                : 'No expenses match your filters. Try adjusting your search criteria.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseList;
