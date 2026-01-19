type Point = { date: string; amount: number };

type Props = {
  data: Point[];
};

const WIDTH = 720;
const HEIGHT = 220;
const PADDING = 20;

function buildPath(points: Point[]) {
  if (!points.length) return '';
  const maxY = Math.max(...points.map((p) => p.amount), 1);
  const stepX = (WIDTH - PADDING * 2) / Math.max(points.length - 1, 1);

  const coords = points.map((p, idx) => {
    const x = PADDING + idx * stepX;
    const y = HEIGHT - PADDING - (p.amount / maxY) * (HEIGHT - PADDING * 2);
    return { x, y };
  });

  const path = [
    `M ${coords[0].x} ${HEIGHT - PADDING}`,
    `L ${coords[0].x} ${coords[0].y}`,
    ...coords.slice(1).map((c) => `L ${c.x} ${c.y}`),
    `L ${coords[coords.length - 1].x} ${HEIGHT - PADDING}`,
    'Z'
  ];

  return path.join(' ');
}

function TrendChart({ data }: Props) {
  if (!data.length) return <p style={{ color: 'var(--muted)' }}>Add expenses to see the trend.</p>;

  const path = buildPath(data);
  const maxY = Math.max(...data.map((p) => p.amount), 1);
  const labels = [data[0].date, data[Math.floor(data.length / 2)]?.date, data[data.length - 1].date].filter(Boolean);

  return (
    <div>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="Spending trend area chart" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect
          x={PADDING}
          y={PADDING}
          width={WIDTH - PADDING * 2}
          height={HEIGHT - PADDING * 2}
          rx={12}
          fill="none"
          stroke="var(--border)"
        />
        <path d={path} fill="url(#area)" stroke="var(--accent)" strokeWidth={2} />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)', fontSize: 13 }}>
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
        <span style={{ marginLeft: 'auto', fontWeight: 600 }}>
          Peak {maxY.toFixed(0)}
        </span>
      </div>
    </div>
  );
}

export default TrendChart;
