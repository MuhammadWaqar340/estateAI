import { SlidersHorizontal, X } from 'lucide-react'
import { filterOptions } from '../../data/publicProperties'
import Button from '../ui/Button'

export default function PropertyFilters({ filters, onChange, onClear, className = '' }) {
  const update = (key, value) => onChange({ ...filters, [key]: value })

  return (
    <aside className={`space-y-6 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <SlidersHorizontal size={18} /> Filters
        </h3>
        <button type="button" onClick={onClear} className="text-xs text-brand-600 dark:text-brand-400 hover:underline">
          Clear all
        </button>
      </div>

      <FilterGroup label="City">
        <select
          value={filters.city}
          onChange={(e) => update('city', e.target.value)}
          className="filter-select"
        >
          <option value="all">All cities</option>
          {filterOptions.cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup label="Area">
        <select value={filters.area} onChange={(e) => update('area', e.target.value)} className="filter-select">
          <option value="all">All areas</option>
          {filterOptions.areas.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup label="Property type">
        <select value={filters.type} onChange={(e) => update('type', e.target.value)} className="filter-select">
          <option value="all">All types</option>
          {filterOptions.types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup label="Bedrooms (min)">
        <select value={filters.bedrooms} onChange={(e) => update('bedrooms', e.target.value)} className="filter-select">
          <option value="all">Any</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>{n}+ beds</option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup label="Bathrooms (min)">
        <select value={filters.bathrooms} onChange={(e) => update('bathrooms', e.target.value)} className="filter-select">
          <option value="all">Any</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>{n}+ baths</option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup label="Max price">
        <select value={filters.maxPrice} onChange={(e) => update('maxPrice', e.target.value)} className="filter-select">
          <option value="all">No limit</option>
          <option value="1000000">Under $1M</option>
          <option value="2000000">Under $2M</option>
          <option value="5000000">Under $5M</option>
          <option value="10000000">Under $10M</option>
          <option value="20000000">Under 2 Cr (PKR)</option>
        </select>
      </FilterGroup>
    </aside>
  )
}

function FilterGroup({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">{label}</label>
      {children}
    </div>
  )
}
