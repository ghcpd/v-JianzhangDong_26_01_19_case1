import { Category } from '../types';

type Props = {
  data: Record<Category, number>;
};

const colors: Record<Category, string> = {
  Food: '#6c7ae0',
  Transport: '#7ad1c7',
  Entertainment: '#f2a66f',
  Housing: '#5f6b8c',
  Health: '#e26d8a',
  Shopping: '#9f8bff',
  Utilities: '#5ec27f',
  Other: '#a0a8b8'
};

function CategoryChart({ data }: Props) {
  const entries = Object.entries(data) as [Category, number][];
  const max = Math.max(...entries.map(([, v]) => v), 1);

  if (!entries.length) return <p style={{ color: 'var(--muted)' }}>No data yet.</p>;

  return (
    <div className="grid" style={{ gap: 10 }}>
      {entries
        .sort((a, b) => b[1] - a[1])
        .map(([cat, value]) => (
          <div key={cat}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="badge-dot" style={{ background: colors[cat] }} />
                <strong>{cat}</strong>
              </div>
              <span style={{ color: 'var(--muted)' }}>${value.toFixed(0)}</span>
            </div>
            <div className="progress-wrap">
              <div
                className="progress-fill"
                style={{
                  width: `${(value / max) * 100}%`,
                  background: colors[cat]
                }}
              />
            </div>
          </div>
        ))}
    </div>
  );
}

export default CategoryChart;
