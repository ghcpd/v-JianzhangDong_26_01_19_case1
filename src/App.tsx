/**
 * Main App Component
 * 
 * Root component that manages the entire application state and navigation
 * Features:
 * - Tab-based navigation (Dashboard, Add/Edit Expense, Expense List)
 * - Central state management for all expenses
 * - Local storage persistence
 * - Sample data for demonstration
 * - Budget setting
 * 
 * Design Notes:
 * - Clean navigation bar with tab switching
 * - Consistent color scheme throughout
 * - Smooth transitions between views
 * - Persistent data using localStorage
 */

import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import AddExpense from './components/AddExpense';
import ExpenseList from './components/ExpenseList';
import { Expense } from './types/expense';
import './App.css';

type TabView = 'dashboard' | 'add' | 'list';

const App: React.FC = () => {
  // State management
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [activeTab, setActiveTab] = useState<TabView>('dashboard');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [monthlyBudget, setMonthlyBudget] = useState<number>(2000);
  const [showBudgetModal, setShowBudgetModal] = useState<boolean>(false);

  // Load expenses from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses');
    const savedBudget = localStorage.getItem('monthlyBudget');

    if (savedExpenses) {
      try {
        setExpenses(JSON.parse(savedExpenses));
      } catch (error) {
        console.error('Error loading expenses from localStorage:', error);
        loadSampleData();
      }
    } else {
      // Load sample data if no saved data exists
      loadSampleData();
    }

    if (savedBudget) {
      setMonthlyBudget(parseFloat(savedBudget));
    }
  }, []);

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    if (expenses.length > 0) {
      localStorage.setItem('expenses', JSON.stringify(expenses));
    }
  }, [expenses]);

  // Save budget to localStorage
  useEffect(() => {
    localStorage.setItem('monthlyBudget', monthlyBudget.toString());
  }, [monthlyBudget]);

  // Load sample data for demonstration
  const loadSampleData = () => {
    const sampleExpenses: Expense[] = [
      {
        id: '1',
        amount: 45.50,
        category: 'Food',
        date: '2026-01-15',
        paymentMethod: 'Credit Card',
        notes: 'Grocery shopping at local market',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        amount: 120.00,
        category: 'Transport',
        date: '2026-01-14',
        paymentMethod: 'Debit Card',
        notes: 'Monthly bus pass',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        amount: 85.75,
        category: 'Entertainment',
        date: '2026-01-12',
        paymentMethod: 'Digital Wallet',
        notes: 'Concert tickets',
        createdAt: new Date().toISOString()
      },
      {
        id: '4',
        amount: 200.00,
        category: 'Bills',
        date: '2026-01-10',
        paymentMethod: 'Bank Transfer',
        notes: 'Electricity and water bill',
        createdAt: new Date().toISOString()
      },
      {
        id: '5',
        amount: 67.30,
        category: 'Healthcare',
        date: '2026-01-08',
        paymentMethod: 'Credit Card',
        notes: 'Pharmacy - prescription refill',
        createdAt: new Date().toISOString()
      },
      {
        id: '6',
        amount: 150.00,
        category: 'Shopping',
        date: '2026-01-05',
        paymentMethod: 'Credit Card',
        notes: 'New running shoes',
        createdAt: new Date().toISOString()
      },
      {
        id: '7',
        amount: 32.50,
        category: 'Food',
        date: '2026-01-18',
        paymentMethod: 'Cash',
        notes: 'Lunch with colleagues',
        createdAt: new Date().toISOString()
      },
      {
        id: '8',
        amount: 95.00,
        category: 'Entertainment',
        date: '2025-12-28',
        paymentMethod: 'Digital Wallet',
        notes: 'Streaming subscriptions',
        createdAt: new Date().toISOString()
      }
    ];
    setExpenses(sampleExpenses);
  };

  // Add new expense
  const handleAddExpense = (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };

    setExpenses([...expenses, newExpense]);
    setActiveTab('list');
    alert('✅ Expense added successfully!');
  };

  // Update existing expense
  const handleUpdateExpense = (updatedExpense: Expense) => {
    setExpenses(expenses.map(exp => 
      exp.id === updatedExpense.id ? updatedExpense : exp
    ));
    setEditingExpense(null);
    setActiveTab('list');
    alert('✅ Expense updated successfully!');
  };

  // Delete expense
  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
    alert('✅ Expense deleted successfully!');
  };

  // Edit expense - switch to add/edit tab
  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setActiveTab('add');
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  // Update budget
  const handleBudgetUpdate = (newBudget: string) => {
    const budget = parseFloat(newBudget);
    if (!isNaN(budget) && budget > 0) {
      setMonthlyBudget(budget);
      setShowBudgetModal(false);
      alert('✅ Budget updated successfully!');
    } else {
      alert('❌ Please enter a valid budget amount');
    }
  };

  // Clear all data
  const handleClearData = () => {
    if (window.confirm('⚠️ Are you sure you want to clear all expense data? This action cannot be undone.')) {
      setExpenses([]);
      localStorage.removeItem('expenses');
      alert('✅ All data cleared!');
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">💰 Personal Expense Tracker</h1>
          <p className="app-subtitle">Manage your finances with ease</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn-budget" 
            onClick={() => setShowBudgetModal(true)}
            title="Set monthly budget"
          >
            🎯 Budget: ${monthlyBudget}
          </button>
          <button 
            className="btn-clear" 
            onClick={handleClearData}
            title="Clear all data"
          >
            🗑️ Clear All
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="nav-tabs">
        <button
          className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={`nav-tab ${activeTab === 'add' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('add');
            if (activeTab !== 'add') setEditingExpense(null);
          }}
        >
          {editingExpense ? '✏️ Edit Expense' : '➕ Add Expense'}
        </button>
        <button
          className={`nav-tab ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          📝 Expense List ({expenses.length})
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="app-content">
        {activeTab === 'dashboard' && (
          <Dashboard expenses={expenses} monthlyBudget={monthlyBudget} />
        )}
        {activeTab === 'add' && (
          <AddExpense
            onAddExpense={handleAddExpense}
            onUpdateExpense={handleUpdateExpense}
            editingExpense={editingExpense}
            onCancelEdit={handleCancelEdit}
          />
        )}
        {activeTab === 'list' && (
          <ExpenseList
            expenses={expenses}
            onEditExpense={handleEditExpense}
            onDeleteExpense={handleDeleteExpense}
          />
        )}
      </main>

      {/* Budget Modal */}
      {showBudgetModal && (
        <div className="modal-overlay" onClick={() => setShowBudgetModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Set Monthly Budget</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const budget = formData.get('budget') as string;
              handleBudgetUpdate(budget);
            }}>
              <input
                type="number"
                name="budget"
                className="modal-input"
                defaultValue={monthlyBudget}
                step="0.01"
                min="1"
                placeholder="Enter budget amount"
                autoFocus
              />
              <div className="modal-actions">
                <button type="button" className="btn-modal-cancel" onClick={() => setShowBudgetModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-modal-submit">
                  Save Budget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2026 Personal Expense Tracker | Built with React & TypeScript</p>
      </footer>
    </div>
  );
};

export default App;
