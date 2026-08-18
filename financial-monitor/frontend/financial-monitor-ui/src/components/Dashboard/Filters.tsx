import type { TransactionStatus } from "../../models/Transaction";
import "./Dashboard.css";

export interface FilterState {
  query: string;
  status: TransactionStatus | "All";
  currency: string;
}

interface FiltersProps {
  filters: FilterState;
  currencies: string[];
  onChange: (next: FilterState) => void;
}

export default function Filters({ filters, currencies, onChange }: FiltersProps) {
  return (
    <div className="filters-row">
      <input
        type="text"
        className="search-input"
        placeholder="Search by transaction ID…"
        value={filters.query}
        onChange={(e) => onChange({ ...filters, query: e.target.value })}
      />

      <select
        className="filter-select"
        value={filters.status}
        onChange={(e) =>
          onChange({ ...filters, status: e.target.value as FilterState["status"] })
        }
      >
        <option value="All">All statuses</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
        <option value="Failed">Failed</option>
      </select>

      <select
        className="filter-select"
        value={filters.currency}
        onChange={(e) => onChange({ ...filters, currency: e.target.value })}
      >
        <option value="All">All currencies</option>
        {currencies.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
