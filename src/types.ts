export type Category =
  | 'Food'
  | 'Transport'
  | 'Entertainment'
  | 'Housing'
  | 'Health'
  | 'Shopping'
  | 'Utilities'
  | 'Other';

export type PaymentMethod = 'Card' | 'Cash' | 'Transfer' | 'Wallet';

export type Expense = {
  id: string;
  amount: number;
  category: Category;
  date: string; // ISO date string (YYYY-MM-DD)
  method: PaymentMethod;
  note?: string;
};

export type Filters = {
  category: Category | 'All';
  search: string;
  from: string;
  to: string;
  sort: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';
};
