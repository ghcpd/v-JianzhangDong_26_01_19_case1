/**
 * =============================================================================
 * EXPENSE CONTEXT - State Management for Expenses
 * =============================================================================
 * 
 * This context provides global state management for expenses throughout the app.
 * Uses React Context API with useReducer for predictable state updates.
 * 
 * Features:
 * - CRUD operations for expenses
 * - Persistence to localStorage
 * - Sample data initialization
 */

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Expense, ExpenseFormData, Budget, DEFAULT_BUDGET } from '../types';

// ============================================================================
// TYPES
// ============================================================================

/**
 * Actions that can be dispatched to modify expense state
 */
type ExpenseAction =
  | { type: 'ADD_EXPENSE'; payload: ExpenseFormData }
  | { type: 'EDIT_EXPENSE'; payload: { id: string; data: ExpenseFormData } }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'SET_EXPENSES'; payload: Expense[] }
  | { type: 'UPDATE_BUDGET'; payload: Budget };

/**
 * Shape of the expense state
 */
interface ExpenseState {
  expenses: Expense[];
  budget: Budget;
}

/**
 * Context value including state and action dispatchers
 */
interface ExpenseContextValue {
  expenses: Expense[];
  budget: Budget;
  addExpense: (data: ExpenseFormData) => void;
  editExpense: (id: string, data: ExpenseFormData) => void;
  deleteExpense: (id: string) => void;
  updateBudget: (budget: Budget) => void;
}

// ============================================================================
// CONTEXT CREATION
// ============================================================================

const ExpenseContext = createContext<ExpenseContextValue | undefined>(undefined);

// ============================================================================
// SAMPLE DATA
// ============================================================================

/**
 * Generate sample expenses for demonstration
 * Creates realistic expense data across different categories and dates
 */
const generateSampleExpenses = (): Expense[] => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  // Sample expense data for the current month
  const sampleData: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>[] = [
    { amount: 45.50, category: 'Food', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-01`, paymentMethod: 'Credit Card', notes: 'Grocery shopping at Whole Foods' },
    { amount: 12.00, category: 'Transport', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-02`, paymentMethod: 'Digital Wallet', notes: 'Uber to downtown' },
    { amount: 89.99, category: 'Entertainment', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-03`, paymentMethod: 'Credit Card', notes: 'Netflix annual subscription' },
    { amount: 156.00, category: 'Shopping', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-04`, paymentMethod: 'Debit Card', notes: 'New running shoes' },
    { amount: 85.00, category: 'Bills', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-05`, paymentMethod: 'Bank Transfer', notes: 'Phone bill' },
    { amount: 32.50, category: 'Food', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-06`, paymentMethod: 'Cash', notes: 'Lunch with colleagues' },
    { amount: 25.00, category: 'Healthcare', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-07`, paymentMethod: 'Credit Card', notes: 'Pharmacy - vitamins' },
    { amount: 199.00, category: 'Education', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-08`, paymentMethod: 'Credit Card', notes: 'Online course - React Advanced' },
    { amount: 67.80, category: 'Food', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-09`, paymentMethod: 'Debit Card', notes: 'Weekly groceries' },
    { amount: 45.00, category: 'Transport', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-10`, paymentMethod: 'Credit Card', notes: 'Gas station fill-up' },
    { amount: 28.99, category: 'Entertainment', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-11`, paymentMethod: 'Digital Wallet', notes: 'Movie tickets' },
    { amount: 350.00, category: 'Bills', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-12`, paymentMethod: 'Bank Transfer', notes: 'Electricity bill' },
    { amount: 18.50, category: 'Food', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-13`, paymentMethod: 'Cash', notes: 'Coffee and pastry' },
    { amount: 75.00, category: 'Shopping', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-14`, paymentMethod: 'Credit Card', notes: 'Book collection' },
    { amount: 120.00, category: 'Healthcare', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-15`, paymentMethod: 'Debit Card', notes: 'Dentist checkup' },
    { amount: 55.00, category: 'Other', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-16`, paymentMethod: 'Cash', notes: 'Birthday gift for friend' },
  ];

  // Convert to full Expense objects with IDs and timestamps
  return sampleData.map(expense => ({
    ...expense,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));
};

// ============================================================================
// REDUCER
// ============================================================================

/**
 * Expense reducer - handles all state mutations
 * Pure function that returns new state based on action type
 */
const expenseReducer = (state: ExpenseState, action: ExpenseAction): ExpenseState => {
  switch (action.type) {
    case 'ADD_EXPENSE': {
      const now = new Date().toISOString();
      const newExpense: Expense = {
        ...action.payload,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      };
      return {
        ...state,
        expenses: [...state.expenses, newExpense],
      };
    }
    
    case 'EDIT_EXPENSE': {
      const { id, data } = action.payload;
      return {
        ...state,
        expenses: state.expenses.map(expense =>
          expense.id === id
            ? { ...expense, ...data, updatedAt: new Date().toISOString() }
            : expense
        ),
      };
    }
    
    case 'DELETE_EXPENSE': {
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload),
      };
    }
    
    case 'SET_EXPENSES': {
      return {
        ...state,
        expenses: action.payload,
      };
    }
    
    case 'UPDATE_BUDGET': {
      return {
        ...state,
        budget: action.payload,
      };
    }
    
    default:
      return state;
  }
};

// ============================================================================
// PROVIDER COMPONENT
// ============================================================================

/**
 * ExpenseProvider - Wraps the app and provides expense state
 * 
 * Features:
 * - Initializes from localStorage if available
 * - Falls back to sample data for demo purposes
 * - Persists changes to localStorage automatically
 */
export const ExpenseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize state with localStorage data or sample data
  const [state, dispatch] = useReducer(expenseReducer, {
    expenses: [],
    budget: DEFAULT_BUDGET,
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses');
    const savedBudget = localStorage.getItem('budget');
    
    if (savedExpenses) {
      try {
        dispatch({ type: 'SET_EXPENSES', payload: JSON.parse(savedExpenses) });
      } catch (e) {
        // If parsing fails, use sample data
        dispatch({ type: 'SET_EXPENSES', payload: generateSampleExpenses() });
      }
    } else {
      // No saved data, initialize with sample expenses
      dispatch({ type: 'SET_EXPENSES', payload: generateSampleExpenses() });
    }
    
    if (savedBudget) {
      try {
        dispatch({ type: 'UPDATE_BUDGET', payload: JSON.parse(savedBudget) });
      } catch (e) {
        // Keep default budget on parse error
      }
    }
  }, []);

  // Persist expenses to localStorage whenever they change
  useEffect(() => {
    if (state.expenses.length > 0) {
      localStorage.setItem('expenses', JSON.stringify(state.expenses));
    }
  }, [state.expenses]);

  // Persist budget to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(state.budget));
  }, [state.budget]);

  // Action dispatchers
  const addExpense = (data: ExpenseFormData) => {
    dispatch({ type: 'ADD_EXPENSE', payload: data });
  };

  const editExpense = (id: string, data: ExpenseFormData) => {
    dispatch({ type: 'EDIT_EXPENSE', payload: { id, data } });
  };

  const deleteExpense = (id: string) => {
    dispatch({ type: 'DELETE_EXPENSE', payload: id });
  };

  const updateBudget = (budget: Budget) => {
    dispatch({ type: 'UPDATE_BUDGET', payload: budget });
  };

  const value: ExpenseContextValue = {
    expenses: state.expenses,
    budget: state.budget,
    addExpense,
    editExpense,
    deleteExpense,
    updateBudget,
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};

// ============================================================================
// CUSTOM HOOK
// ============================================================================

/**
 * useExpenses - Custom hook to access expense context
 * Throws an error if used outside of ExpenseProvider
 */
export const useExpenses = (): ExpenseContextValue => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};
