import { Category, Filters } from '../types';

type Props = {
  categories: Category[];
  filters: Filters;
  onChange: (next: Filters) => void;
};

function FiltersBar({ categories, filters, onChange }: Props) {
  const update = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });

  return (
    <div className="filter-bar">
      <label className="label">
        Keyword
        <input
          type="search"
          placeholder="Search note"
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
        />
      </label>
      <label className="label">
        Category
        <select
          value={filters.category}
          onChange={(e) => update({ category: e.target.value as Filters['category'] })}
        >
          <option value="All">All</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </label>
      <label className="label">
        From
        <input type="date" value={filters.from} onChange={(e) => update({ from: e.target.value })} />
      </label>
      <label className="label">
        To
        <input type="date" value={filters.to} onChange={(e) => update({ to: e.target.value })} />
      </label>
      <label className="label">
        Sort by
        <select
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value as Filters['sort'] })}
        >
          <option value="date-desc">Newest date</option>
          <option value="date-asc">Oldest date</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
      </label>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="button ghost" type="button" onClick={() => onChange({
          category: 'All', search: '', from: '', to: '', sort: 'date-desc'
        })}>
          Reset filters
        </button>
      </div>
    </div>
  );
}

export default FiltersBar;
