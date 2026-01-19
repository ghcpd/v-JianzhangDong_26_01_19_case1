/**
 * AddExpense Component
 * 
 * Form for adding and editing expense records
 * Features:
 * - Input validation
 * - Date picker (defaults to today)
 * - Category and payment method dropdowns
 * - Optional notes field
 * - Dual mode: Add new or Edit existing
 * 
 * Design Notes:
 * - Clean white form on light background
 * - Blue (#4A90E2) primary action button
 * - Red labels for required fields
 * - 16px padding, 12px border radius
 * - Clear visual feedback on interaction
 */

import React, { useState, useEffect } from 'react';
import { Expense, ExpenseCategory, PaymentMethod } from '../types/expense';
import './AddExpense.css';

interface AddExpenseProps {
  onAddExpense: (expense: Omit<Expense, 'id' | 'createdAt'>) => void;
  onUpdateExpense: (expense: Expense) => void;
  editingExpense: Expense | null;
  onCancelEdit: () => void;
}

const AddExpense: React.FC<AddExpenseProps> = ({
  onAddExpense,
  onUpdateExpense,
  editingExpense,
  onCancelEdit
}) => {
  // Form state
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<ExpenseCategory>('Food');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const [notes, setNotes] = useState<string>('');

  // Available options for dropdowns
  const categories: ExpenseCategory[] = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Healthcare', 'Bills', 'Other'];
  const paymentMethods: PaymentMethod[] = ['Cash', 'Credit Card', 'Debit Card', 'Digital Wallet', 'Bank Transfer'];

  // Populate form when editing
  useEffect(() => {
    if (editingExpense) {
      setAmount(editingExpense.amount.toString());
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
      setPaymentMethod(editingExpense.paymentMethod);
      setNotes(editingExpense.notes || '');
    }
  }, [editingExpense]);

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate amount
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Please enter a valid amount greater than 0');
      return;
    }

    // Create expense object
    const expenseData = {
      amount: parsedAmount,
      category,
      date,
      paymentMethod,
      notes: notes.trim()
    };

    // Add or update expense
    if (editingExpense) {
      onUpdateExpense({
        ...editingExpense,
        ...expenseData
      });
    } else {
      onAddExpense(expenseData);
    }

    // Reset form
    resetForm();
  };

  // Reset form to default values
  const resetForm = () => {
    setAmount('');
    setCategory('Food');
    setDate(new Date().toISOString().split('T')[0]);
    setPaymentMethod('Cash');
    setNotes('');
  };

  // Handle cancel edit
  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  return (
    <div className="add-expense-container">
      <div className="add-expense-card">
        <h2 className="form-title">
          {editingExpense ? '✏️ Edit Expense' : '➕ Add New Expense'}
        </h2>
        
        <form onSubmit={handleSubmit} className="expense-form">
          {/* Amount Input */}
          <div className="form-group">
            <label htmlFor="amount" className="form-label required">
              Amount ($)
            </label>
            <input
              type="number"
              id="amount"
              className="form-input"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0.01"
              required
            />
          </div>

          {/* Category Select */}
          <div className="form-group">
            <label htmlFor="category" className="form-label required">
              Category
            </label>
            <select
              id="category"
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
              required
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Date Input */}
          <div className="form-group">
            <label htmlFor="date" className="form-label required">
              Date
            </label>
            <input
              type="date"
              id="date"
              className="form-input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          {/* Payment Method Select */}
          <div className="form-group">
            <label htmlFor="paymentMethod" className="form-label required">
              Payment Method
            </label>
            <select
              id="paymentMethod"
              className="form-select"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              required
            >
              {paymentMethods.map(method => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </div>

          {/* Notes Textarea */}
          <div className="form-group full-width">
            <label htmlFor="notes" className="form-label">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              className="form-textarea"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any additional details..."
              rows={3}
              maxLength={200}
            />
            <span className="char-count">{notes.length}/200</span>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            {editingExpense && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
            <button type="submit" className="btn btn-primary">
              {editingExpense ? 'Update Expense' : 'Add Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExpense;
