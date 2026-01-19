/**
 * =============================================================================
 * MAIN APP COMPONENT
 * =============================================================================
 * 
 * Root component that assembles the expense tracker application.
 * Provides layout structure and tab navigation between views.
 * 
 * Layout Structure:
 * - Header with app title
 * - Navigation tabs (Dashboard, Expenses)
 * - Main content area (tabbed views)
 * - Add Expense floating action button
 */

import React, { useState } from 'react';
import { ExpenseProvider, useExpenses } from './context/ExpenseContext';
import Dashboard from './components/Dashboard';
import ExpenseList from './components/ExpenseList';
import Modal from './components/Modal';
import ExpenseForm from './components/ExpenseForm';
import { ExpenseFormData } from './types';
import './App.css';

// ============================================================================
// TAB TYPES
// ============================================================================

type TabType = 'dashboard' | 'expenses';

// ============================================================================
// MAIN APP CONTENT (needs to be inside provider)
// ============================================================================

const AppContent: React.FC = () => {
  const { addExpense } = useExpenses();
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);

  /**
   * Handle new expense submission
   */
  const handleAddExpense = (data: ExpenseFormData) => {
    addExpense(data);
    setShowAddModal(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="logo-icon"
            >
              <rect width="32" height="32" rx="8" fill="#4A90A4" />
              <path
                d="M16 8V24M8 16H24"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="16" cy="16" r="6" stroke="white" strokeWidth="2" />
            </svg>
            <h1 className="app-title">Expense Tracker</h1>
          </div>
          <p className="app-subtitle">Personal Budget Dashboard</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="app-nav">
        <div className="nav-content">
          <button
            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 2.25H2.25V7.5H7.5V2.25Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15.75 2.25H10.5V7.5H15.75V2.25Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15.75 10.5H10.5V15.75H15.75V10.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7.5 10.5H2.25V15.75H7.5V10.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Dashboard
          </button>
          <button
            className={`nav-tab ${activeTab === 'expenses' ? 'active' : ''}`}
            onClick={() => setActiveTab('expenses')}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.75 3H2.25C1.42157 3 0.75 3.67157 0.75 4.5V13.5C0.75 14.3284 1.42157 15 2.25 15H15.75C16.5784 15 17.25 14.3284 17.25 13.5V4.5C17.25 3.67157 16.5784 3 15.75 3Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M0.75 7.5H17.25"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Expenses
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="app-main">
        <div className="main-content">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'expenses' && <ExpenseList />}
        </div>
      </main>

      {/* Floating Add Button */}
      <button
        className="fab"
        onClick={() => setShowAddModal(true)}
        aria-label="Add new expense"
        title="Add new expense"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 5V19M5 12H19"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Add Expense Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Expense"
      >
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setShowAddModal(false)}
          submitLabel="Add Expense"
        />
      </Modal>
    </div>
  );
};

// ============================================================================
// APP WRAPPER WITH PROVIDER
// ============================================================================

const App: React.FC = () => {
  return (
    <ExpenseProvider>
      <AppContent />
    </ExpenseProvider>
  );
};

export default App;
