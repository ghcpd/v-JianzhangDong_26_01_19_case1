/**
 * =============================================================================
 * EXPENSE FORM COMPONENT
 * =============================================================================
 * 
 * A reusable form component for adding and editing expenses.
 * Used in both the "Add Expense" modal and "Edit Expense" modal.
 * 
 * Features:
 * - Form validation
 * - Category selection with visual indicators
 * - Date picker
 * - Payment method dropdown
 * - Optional notes field
 * 
 * Design Notes:
 * - Border radius: 8px for inputs (soft, modern feel)
 * - Input padding: 12px horizontal, 10px vertical
 * - Label spacing: 6px margin-bottom
 * - Focus state: Blue outline with box-shadow
 */

import React, { useState, useEffect } from 'react';
import {
  ExpenseFormData,
  ExpenseCategory,
  PaymentMethod,
  EXPENSE_CATEGORIES,
  PAYMENT_METHODS,
  CATEGORY_COLORS,
} from '../types';
import './ExpenseForm.css';

// ============================================================================
// COMPONENT PROPS
// ============================================================================

interface ExpenseFormProps {
  /** Initial data for editing mode, undefined for create mode */
  initialData?: ExpenseFormData;
  /** Callback when form is submitted with valid data */
  onSubmit: (data: ExpenseFormData) => void;
  /** Callback when user cancels the form */
  onCancel: () => void;
  /** Submit button label - "Add Expense" or "Save Changes" */
  submitLabel?: string;
}

// ============================================================================
// COMPONENT
// ============================================================================

/**
 * ExpenseForm - Form for creating or editing expenses
 * 
 * The form includes validation for required fields and provides
 * a clean, accessible interface for expense data entry.
 */
const ExpenseForm: React.FC<ExpenseFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = 'Add Expense',
}) => {
  // Form state - initialize with provided data or defaults
  const [amount, setAmount] = useState<string>(
    initialData?.amount?.toString() || ''
  );
  const [category, setCategory] = useState<ExpenseCategory>(
    initialData?.category || 'Food'
  );
  const [date, setDate] = useState<string>(
    initialData?.date || new Date().toISOString().split('T')[0]
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    initialData?.paymentMethod || 'Credit Card'
  );
  const [notes, setNotes] = useState<string>(initialData?.notes || '');
  
  // Validation state
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Update form when initialData changes (for edit mode)
  useEffect(() => {
    if (initialData) {
      setAmount(initialData.amount.toString());
      setCategory(initialData.category);
      setDate(initialData.date);
      setPaymentMethod(initialData.paymentMethod);
      setNotes(initialData.notes || '');
    }
  }, [initialData]);

  /**
   * Validate form fields
   * Returns true if valid, false otherwise
   */
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    // Amount validation
    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }
    
    // Date validation
    if (!date) {
      newErrors.date = 'Please select a date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    const formData: ExpenseFormData = {
      amount: parseFloat(amount),
      category,
      date,
      paymentMethod,
      notes: notes.trim() || undefined,
    };
    
    onSubmit(formData);
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      {/* Amount Input */}
      <div className="form-group">
        <label htmlFor="amount" className="form-label">
          Amount ($) <span className="required">*</span>
        </label>
        <div className="amount-input-wrapper">
          <span className="currency-symbol">$</span>
          <input
            type="number"
            id="amount"
            className={`form-input amount-input ${errors.amount ? 'error' : ''}`}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0"
            aria-describedby={errors.amount ? 'amount-error' : undefined}
          />
        </div>
        {errors.amount && (
          <span id="amount-error" className="error-message">
            {errors.amount}
          </span>
        )}
      </div>

      {/* Category Selection */}
      <div className="form-group">
        <label className="form-label">
          Category <span className="required">*</span>
        </label>
        <div className="category-grid">
          {EXPENSE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-button ${category === cat ? 'selected' : ''}`}
              style={{
                '--category-color': CATEGORY_COLORS[cat],
              } as React.CSSProperties}
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
            >
              <span className="category-indicator" />
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Date Input */}
      <div className="form-group">
        <label htmlFor="date" className="form-label">
          Date <span className="required">*</span>
        </label>
        <input
          type="date"
          id="date"
          className={`form-input ${errors.date ? 'error' : ''}`}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-describedby={errors.date ? 'date-error' : undefined}
        />
        {errors.date && (
          <span id="date-error" className="error-message">
            {errors.date}
          </span>
        )}
      </div>

      {/* Payment Method Dropdown */}
      <div className="form-group">
        <label htmlFor="paymentMethod" className="form-label">
          Payment Method <span className="required">*</span>
        </label>
        <select
          id="paymentMethod"
          className="form-input form-select"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
        >
          {PAYMENT_METHODS.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </div>

      {/* Notes Textarea */}
      <div className="form-group">
        <label htmlFor="notes" className="form-label">
          Notes <span className="optional">(optional)</span>
        </label>
        <textarea
          id="notes"
          className="form-input form-textarea"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add any additional details..."
          rows={3}
        />
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
