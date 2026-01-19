/**
 * =============================================================================
 * EXPENSE LIST COMPONENT
 * =============================================================================
 * 
 * Displays a filterable, sortable list of expenses in a table format.
 * Includes search, category filter, date range filter, and sorting options.
 * 
 * Features:
 * - Table view with responsive design
 * - Sort by date, amount, or category
 * - Filter by category, payment method, date range
 * - Keyword search in notes
 * - Edit and Delete actions per row
 * 
 * Design Notes:
 * - Table rows: Alternating subtle backgrounds for readability
 * - Action buttons: Icon-only with tooltips
 * - Category badges: Colored pills matching category colors
 * - Responsive: Stacks to card view on mobile
 */

import React, { useState, useMemo } from 'react';
import {
  Expense,
  ExpenseFilters,
  ExpenseSort,
  ExpenseFormData,
  EXPENSE_CATEGORIES,
  PAYMENT_METHODS,
  CATEGORY_COLORS,
} from '../types';
import { useExpenses } from '../context/ExpenseContext';
import Modal from './Modal';
import ExpenseForm from './ExpenseForm';
import ConfirmDialog from './ConfirmDialog';
import './ExpenseList.css';

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Format date for display (e.g., "Jan 15, 2024")
 */
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format currency amount (e.g., "$45.50")
 */
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

// ============================================================================
// COMPONENT
// ============================================================================

const ExpenseList: React.FC = () => {
  const { expenses, editExpense, deleteExpense } = useExpenses();

  // Filter state
  const [filters, setFilters] = useState<ExpenseFilters>({
    category: 'All',
    dateFrom: '',
    dateTo: '',
    searchQuery: '',
    paymentMethod: 'All',
  });

  // Sort state
  const [sort, setSort] = useState<ExpenseSort>({
    field: 'date',
    direction: 'desc',
  });

  // Modal state for editing
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);

  // Confirm dialog state for deleting
  const [deletingExpenseId, setDeletingExpenseId] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  /**
   * Filter and sort expenses based on current settings
   */
  const filteredExpenses = useMemo(() => {
    let result = [...expenses];

    // Apply category filter
    if (filters.category !== 'All') {
      result = result.filter(exp => exp.category === filters.category);
    }

    // Apply payment method filter
    if (filters.paymentMethod !== 'All') {
      result = result.filter(exp => exp.paymentMethod === filters.paymentMethod);
    }

    // Apply date range filter
    if (filters.dateFrom) {
      result = result.filter(exp => exp.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      result = result.filter(exp => exp.date <= filters.dateTo);
    }

    // Apply search query filter (searches in notes)
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase().trim();
      result = result.filter(exp =>
        exp.notes?.toLowerCase().includes(query) ||
        exp.category.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;
      
      switch (sort.field) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'amount':
          comparison = a.amount - b.amount;
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
      }
      
      return sort.direction === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [expenses, filters, sort]);

  /**
   * Handle sort column click
   */
  const handleSort = (field: ExpenseSort['field']) => {
    setSort(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  /**
   * Get sort indicator for column header
   */
  const getSortIndicator = (field: ExpenseSort['field']): string => {
    if (sort.field !== field) return '';
    return sort.direction === 'asc' ? ' ↑' : ' ↓';
  };

  /**
   * Handle edit button click
   */
  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense);
    setShowEditModal(true);
  };

  /**
   * Handle edit form submission
   */
  const handleEditSubmit = (data: ExpenseFormData) => {
    if (editingExpense) {
      editExpense(editingExpense.id, data);
      setShowEditModal(false);
      setEditingExpense(null);
    }
  };

  /**
   * Handle delete button click
   */
  const handleDeleteClick = (expenseId: string) => {
    setDeletingExpenseId(expenseId);
    setShowDeleteConfirm(true);
  };

  /**
   * Handle delete confirmation
   */
  const handleDeleteConfirm = () => {
    if (deletingExpenseId) {
      deleteExpense(deletingExpenseId);
      setDeletingExpenseId(null);
    }
  };

  /**
   * Clear all filters
   */
  const clearFilters = () => {
    setFilters({
      category: 'All',
      dateFrom: '',
      dateTo: '',
      searchQuery: '',
      paymentMethod: 'All',
    });
  };

  // Check if any filters are active
  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.paymentMethod !== 'All' ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.searchQuery;

  return (
    <div className="expense-list-container">
      {/* Filters Section */}
      <div className="filters-section">
        <h3 className="filters-title">Filters</h3>
        
        <div className="filters-grid">
          {/* Search Input */}
          <div className="filter-group">
            <label htmlFor="search" className="filter-label">Search</label>
            <div className="search-input-wrapper">
              <svg
                className="search-icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 14L11.1 11.1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="text"
                id="search"
                className="filter-input search-input"
                placeholder="Search notes..."
                value={filters.searchQuery}
                onChange={(e) => setFilters(f => ({ ...f, searchQuery: e.target.value }))}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="filter-group">
            <label htmlFor="category-filter" className="filter-label">Category</label>
            <select
              id="category-filter"
              className="filter-input filter-select"
              value={filters.category}
              onChange={(e) => setFilters(f => ({ ...f, category: e.target.value as any }))}
            >
              <option value="All">All Categories</option>
              {EXPENSE_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Payment Method Filter */}
          <div className="filter-group">
            <label htmlFor="payment-filter" className="filter-label">Payment</label>
            <select
              id="payment-filter"
              className="filter-input filter-select"
              value={filters.paymentMethod}
              onChange={(e) => setFilters(f => ({ ...f, paymentMethod: e.target.value as any }))}
            >
              <option value="All">All Methods</option>
              {PAYMENT_METHODS.map(method => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </div>

          {/* Date From Filter */}
          <div className="filter-group">
            <label htmlFor="date-from" className="filter-label">From</label>
            <input
              type="date"
              id="date-from"
              className="filter-input"
              value={filters.dateFrom}
              onChange={(e) => setFilters(f => ({ ...f, dateFrom: e.target.value }))}
            />
          </div>

          {/* Date To Filter */}
          <div className="filter-group">
            <label htmlFor="date-to" className="filter-label">To</label>
            <input
              type="date"
              id="date-to"
              className="filter-input"
              value={filters.dateTo}
              onChange={(e) => setFilters(f => ({ ...f, dateTo: e.target.value }))}
            />
          </div>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear All Filters
          </button>
        )}
      </div>

      {/* Results Count */}
      <div className="results-info">
        <span className="results-count">
          {filteredExpenses.length} {filteredExpenses.length === 1 ? 'expense' : 'expenses'}
        </span>
      </div>

      {/* Expense Table */}
      {filteredExpenses.length > 0 ? (
        <div className="table-wrapper">
          <table className="expense-table">
            <thead>
              <tr>
                <th
                  className="sortable"
                  onClick={() => handleSort('date')}
                >
                  Date{getSortIndicator('date')}
                </th>
                <th
                  className="sortable"
                  onClick={() => handleSort('category')}
                >
                  Category{getSortIndicator('category')}
                </th>
                <th>Payment</th>
                <th>Notes</th>
                <th
                  className="sortable amount-col"
                  onClick={() => handleSort('amount')}
                >
                  Amount{getSortIndicator('amount')}
                </th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((expense) => (
                <tr key={expense.id}>
                  <td className="date-cell">{formatDate(expense.date)}</td>
                  <td>
                    <span
                      className="category-badge"
                      style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}
                    >
                      {expense.category}
                    </span>
                  </td>
                  <td className="payment-cell">{expense.paymentMethod}</td>
                  <td className="notes-cell">
                    {expense.notes || <span className="no-notes">—</span>}
                  </td>
                  <td className="amount-cell">{formatCurrency(expense.amount)}</td>
                  <td className="actions-cell">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleEditClick(expense)}
                      title="Edit expense"
                      aria-label="Edit expense"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M11.3333 2.00001C11.5084 1.82491 11.7163 1.68602 11.9451 1.59126C12.1739 1.4965 12.4191 1.44772 12.6667 1.44772C12.9143 1.44772 13.1595 1.4965 13.3883 1.59126C13.617 1.68602 13.8249 1.82491 14 2.00001C14.1751 2.17511 14.314 2.38297 14.4088 2.61175C14.5035 2.84052 14.5523 3.08571 14.5523 3.33334C14.5523 3.58098 14.5035 3.82617 14.4088 4.05494C14.314 4.28372 14.1751 4.49158 14 4.66668L5 13.6667L1.33333 14.6667L2.33333 11L11.3333 2.00001Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDeleteClick(expense.id)}
                      title="Delete expense"
                      aria-label="Delete expense"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2 4H3.33333H14"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M5.33333 4V2.66667C5.33333 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31304 1.33334 6.66667 1.33334H9.33333C9.68696 1.33334 10.0261 1.47381 10.2761 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2761 14.2761C12.0261 14.5262 11.687 14.6667 11.3333 14.6667H4.66667C4.31304 14.6667 3.97391 14.5262 3.72386 14.2761C3.47381 14.0261 3.33333 13.687 3.33333 13.3333V4H12.6667Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M42 12L36 6H12L6 12V36L12 42H36L42 36V12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 16V24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 32H24.02"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3 className="empty-title">No expenses found</h3>
          <p className="empty-message">
            {hasActiveFilters
              ? 'Try adjusting your filters to see more results.'
              : 'Add your first expense to get started!'}
          </p>
          {hasActiveFilters && (
            <button className="btn btn-secondary" onClick={clearFilters}>
              Clear Filters
            </button>
          )}
        </div>
      )}

      {/* Edit Expense Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingExpense(null);
        }}
        title="Edit Expense"
      >
        {editingExpense && (
          <ExpenseForm
            initialData={{
              amount: editingExpense.amount,
              category: editingExpense.category,
              date: editingExpense.date,
              paymentMethod: editingExpense.paymentMethod,
              notes: editingExpense.notes,
            }}
            onSubmit={handleEditSubmit}
            onCancel={() => {
              setShowEditModal(false);
              setEditingExpense(null);
            }}
            submitLabel="Save Changes"
          />
        )}
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setDeletingExpenseId(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Expense"
        message="Are you sure you want to delete this expense? This action cannot be undone."
        confirmLabel="Delete"
        isDestructive
      />
    </div>
  );
};

export default ExpenseList;
