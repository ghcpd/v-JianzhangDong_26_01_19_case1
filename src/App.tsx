import { useMemo, useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseTable from './components/ExpenseTable';
import FiltersBar from './components/FiltersBar';
import StatsCards from './components/StatsCards';
import CategoryChart from './components/CategoryChart';
import TrendChart from './components/TrendChart';
import ConfirmationDialog from './components/ConfirmationDialog';
import { Category, Expense, Filters } from './types';

const categories: Category[] = [
  'Food',
  'Transport',
  'Entertainment',
  'Housing',
  'Health',
  'Shopping',
  'Utilities',
  'Other'
];

const paymentMethods = ['Card', 'Cash', 'Transfer', 'Wallet'] as const;

const initialExpenses: Expense[] = [
  {
    id: 'e1',
    amount: 18.5,
    category: 'Food',
    date: '2026-01-05',
    method: 'Card',
    note: 'Lunch with colleagues'
  },
  {
    id: 'e2',
    amount: 42,
    category: 'Transport',
    date: '2026-01-06',
    method: 'Card',
    note: 'Weekly metro pass'
  },
  {
    id: 'e3',
    amount: 220,
    category: 'Housing',
    date: '2026-01-02',
    method: 'Transfer',
    note: 'Utilities split'
  },
  {
    id: 'e4',
    amount: 75,
    category: 'Entertainment',
    date: '2026-01-08',
    method: 'Card',
    note: 'Concert ticket'
  },
  {
    id: 'e5',
    amount: 54,
    category: 'Shopping',
    date: '2026-01-10',
    method: 'Cash',
    note: 'Groceries top-up'
  }
];

const monthlyBudget = 2200;

function filterExpenses(expenses: Expense[], filters: Filters): Expense[] {
  return expenses
    .filter((item) => {
      if (filters.category !== 'All' && item.category !== filters.category) return false;
      if (filters.search) {
        const term = filters.search.toLowerCase();
        if (!item.note?.toLowerCase().includes(term)) return false;
      }
      if (filters.from && item.date < filters.from) return false;
      if (filters.to && item.date > filters.to) return false;
      return true;
    })
    .sort((a, b) => {
      switch (filters.sort) {
        case 'date-asc':
          return a.date.localeCompare(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'date-desc':
        default:
          return b.date.localeCompare(a.date);
      }
    });
}

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [filters, setFilters] = useState<Filters>({
    category: 'All',
    search: '',
    from: '',
    to: '',
    sort: 'date-desc'
  });
  const [editing, setEditing] = useState<Expense | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Expense | null>(null);

  const filteredExpenses = useMemo(
    () => filterExpenses(expenses, filters),
    [expenses, filters]
  );

  const totals = useMemo(() => {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const byCategory = expenses.reduce<Record<Category, number>>((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<Category, number>);
    return { total, byCategory };
  }, [expenses]);

  const trendData = useMemo(() => {
    const byDate: Record<string, number> = {};
    expenses.forEach((e) => {
      byDate[e.date] = (byDate[e.date] || 0) + e.amount;
    });
    return Object.entries(byDate)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, amount]) => ({ date, amount }));
  }, [expenses]);

  const handleSubmit = (payload: Omit<Expense, 'id'>, id?: string) => {
    if (id) {
      setExpenses((prev) => prev.map((e) => (e.id === id ? { ...payload, id } : e)));
      setEditing(null);
    } else {
      const newExpense: Expense = {
        ...payload,
        id: crypto.randomUUID()
      };
      setExpenses((prev) => [newExpense, ...prev]);
    }
  };

  const handleEdit = (expense: Expense) => {
    setEditing(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (expense: Expense) => {
    setPendingDelete(expense);
  };

  const confirmDelete = () => {
    if (pendingDelete) {
      setExpenses((prev) => prev.filter((e) => e.id !== pendingDelete.id));
      setPendingDelete(null);
    }
  };

  const cancelDelete = () => setPendingDelete(null);

  const budgetUsed = Math.min((totals.total / monthlyBudget) * 100, 160);

  return (
    <div className="app-shell">
      <header className="header">
        <div>
          <div className="badge">Personal Expense Tracker</div>
          <h1 style={{ margin: '8px 0 0 0' }}>Expense Tracker & Budget Pulse</h1>
          <p style={{ color: 'var(--muted)', marginTop: 6 }}>
            Log daily costs, stay within your monthly budget, and get instant visual feedback.
          </p>
        </div>
        <div className="pill-group" aria-label="Quick filters">
          <button
            className={`pill ${filters.category === 'All' ? 'active' : ''}`}
            onClick={() => setFilters((f) => ({ ...f, category: 'All' }))}
          >
            All
          </button>
          {categories.slice(0, 4).map((cat) => (
            <button
              key={cat}
              className={`pill ${filters.category === cat ? 'active' : ''}`}
              onClick={() => setFilters((f) => ({ ...f, category: cat }))}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-2">
        <div className="card">
          <h3>{editing ? 'Edit expense' : 'Add an expense'}</h3>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>
            Capture amount, category, payment method, date, and a short note.
          </p>
          <ExpenseForm
            categories={categories}
            methods={paymentMethods}
            onSubmit={handleSubmit}
            editing={editing}
            onCancelEdit={() => setEditing(null)}
          />
        </div>

        <StatsCards
          total={totals.total}
          budget={monthlyBudget}
          budgetUsedPercent={budgetUsed}
          expensesThisMonth={expenses.length}
        />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3>Filters & sorting</h3>
          <FiltersBar categories={categories} filters={filters} onChange={setFilters} />
        </div>
        <div className="card">
          <h3>Category breakdown</h3>
          <CategoryChart data={totals.byCategory} />
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Expenses</h3>
          <span className="chip">{filteredExpenses.length} items</span>
        </div>
        <ExpenseTable
          expenses={filteredExpenses}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <div className="card">
        <h3>Spending trend</h3>
        <TrendChart data={trendData} />
      </div>

      <ConfirmationDialog
        open={Boolean(pendingDelete)}
        title="Delete expense"
        description="This will permanently remove the expense."
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

export default App;
