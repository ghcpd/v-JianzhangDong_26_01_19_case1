type Props = {
  total: number;
  budget: number;
  budgetUsedPercent: number;
  expensesThisMonth: number;
};

function formatCurrency(value: number) {
  return value.toLocaleString(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });
}

function StatItem({ title, value, hint, accent }: { title: string; value: string; hint: string; accent: string }) {
  return (
    <div className="card" style={{ borderTop: `4px solid ${accent}` }}>
      <p style={{ color: 'var(--muted)', margin: 0 }}>{title}</p>
      <h2 style={{ margin: '6px 0' }}>{value}</h2>
      <p style={{ color: 'var(--muted)', margin: 0, fontSize: 13 }}>{hint}</p>
    </div>
  );
}

function StatsCards({ total, budget, budgetUsedPercent, expensesThisMonth }: Props) {
  return (
    <div className="grid grid-3">
      <StatItem
        title="Total spent this month"
        value={formatCurrency(total)}
        hint="Combined amount across all categories"
        accent="var(--accent)"
      />
      <div className="card" style={{ borderTop: '4px solid var(--accent-2)' }}>
        <p style={{ color: 'var(--muted)', margin: 0 }}>Budget usage</p>
        <h2 style={{ margin: '6px 0' }}>{Math.round(budgetUsedPercent)}%</h2>
        <p style={{ color: 'var(--muted)', margin: 0, fontSize: 13 }}>
          Monthly budget {formatCurrency(budget)}
        </p>
        <div className="progress-wrap">
          <div
            className="progress-fill"
            style={{ width: `${budgetUsedPercent}%`, background: 'linear-gradient(90deg, var(--accent-2), var(--accent))' }}
          />
        </div>
      </div>
      <StatItem
        title="Entries tracked"
        value={`${expensesThisMonth} expenses`}
        hint="Keep logging daily for sharper insights"
        accent="var(--accent-3)"
      />
    </div>
  );
}

export default StatsCards;
