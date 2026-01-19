import { Expense } from '../types';

type Props = {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric'
  });
}

function ExpenseTable({ expenses, onEdit, onDelete }: Props) {
  if (!expenses.length) {
    return <p style={{ color: 'var(--muted)' }}>No expenses match the current filters.</p>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Note</th>
            <th>Method</th>
            <th>Amount</th>
            <th style={{ width: 120 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{formatDate(expense.date)}</td>
              <td>
                <span className="chip">{expense.category}</span>
              </td>
              <td style={{ maxWidth: 320, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                {expense.note || '—'}
              </td>
              <td>{expense.method}</td>
              <td style={{ fontWeight: 700 }}>${expense.amount.toFixed(2)}</td>
              <td>
                <div className="table-actions">
                  <button className="button secondary" onClick={() => onEdit(expense)}>
                    Edit
                  </button>
                  <button className="button ghost" onClick={() => onDelete(expense)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseTable;
