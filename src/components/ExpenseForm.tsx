import { useEffect, useState } from 'react';
import { Category, Expense, PaymentMethod } from '../types';

type Props = {
  categories: Category[];
  methods: readonly PaymentMethod[];
  onSubmit: (payload: Omit<Expense, 'id'>, id?: string) => void;
  editing: Expense | null;
  onCancelEdit: () => void;
};

const emptyDate = new Date().toISOString().slice(0, 10);

function ExpenseForm({ categories, methods, onSubmit, editing, onCancelEdit }: Props) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');
  const [method, setMethod] = useState<PaymentMethod>('Card');
  const [date, setDate] = useState(emptyDate);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (editing) {
      setAmount(editing.amount.toString());
      setCategory(editing.category);
      setMethod(editing.method);
      setDate(editing.date);
      setNote(editing.note || '');
    }
  }, [editing]);

  const reset = () => {
    setAmount('');
    setCategory('Food');
    setMethod('Card');
    setDate(emptyDate);
    setNote('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(amount);
    if (Number.isNaN(value) || value <= 0) return;

    onSubmit(
      {
        amount: value,
        category,
        method,
        date,
        note: note.trim()
      },
      editing?.id
    );

    reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-row">
        <label className="label">
          Amount
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            required
          />
        </label>
        <label className="label">
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
        <label className="label">
          Payment method
          <select value={method} onChange={(e) => setMethod(e.target.value as PaymentMethod)}>
            {methods.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <label className="label">
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
      </div>
      <div className="label" style={{ marginBottom: 12 }}>
        Note (optional)
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          placeholder="What was this for?"
        />
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="submit" className="button">
          {editing ? 'Update expense' : 'Save expense'}
        </button>
        {editing && (
          <button type="button" className="button secondary" onClick={onCancelEdit}>
            Cancel edit
          </button>
        )}
      </div>
    </form>
  );
}

export default ExpenseForm;
