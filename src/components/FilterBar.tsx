import { STATUSES, type SortOrder, type StatusFilter } from '../types'

interface FilterBarProps {
  query: string
  statusFilter: StatusFilter
  sortOrder: SortOrder
  onQueryChange: (query: string) => void
  onStatusFilterChange: (status: StatusFilter) => void
  onSortOrderChange: (sortOrder: SortOrder) => void
}

export function FilterBar({
  query,
  statusFilter,
  sortOrder,
  onQueryChange,
  onStatusFilterChange,
  onSortOrderChange,
}: FilterBarProps) {
  return (
    <section className="filter-bar" aria-label="応募先を探す">
      <div className="field field-search">
        <label htmlFor="search">検索</label>
        <input
          id="search"
          type="search"
          value={query}
          placeholder="会社名・職種・次にやること"
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="status-filter">ステータス</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(event) => onStatusFilterChange(event.target.value as StatusFilter)}
        >
          <option value="すべて">すべて</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="sort-order">並び順</label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(event) => onSortOrderChange(event.target.value as SortOrder)}
        >
          <option value="deadline">締切が近い順</option>
          <option value="priority">優先度が高い順</option>
        </select>
      </div>
    </section>
  )
}
