import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, LayoutGrid, List } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Input from '../../components/ui/Input'
import PropertyFilters from '../../components/public/PropertyFilters'
import PropertyGrid from '../../components/public/PropertyGrid'
import { publicProperties } from '../../data/publicProperties'
import { filterProperties } from '../../utils/propertySearch'
import { useDebounce } from '../../hooks/useDebounce'

const defaultFilters = {
  search: '',
  city: 'all',
  area: 'all',
  type: 'all',
  bedrooms: 'all',
  bathrooms: 'all',
  maxPrice: 'all',
  sort: 'newest',
}

export default function PropertiesListingPage() {
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState({
    ...defaultFilters,
    search: searchParams.get('q') || '',
  })
  const [layout, setLayout] = useState('grid')
  const [mobileFilters, setMobileFilters] = useState(false)
  const debouncedSearch = useDebounce(filters.search)

  const filtered = useMemo(() => {
    const maxPrice = filters.maxPrice === 'all' ? Infinity : Number(filters.maxPrice)
    return filterProperties(publicProperties, {
      ...filters,
      search: debouncedSearch,
      maxPrice,
    })
  }, [filters, debouncedSearch])

  const clearFilters = () => setFilters(defaultFilters)

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold">Browse properties</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Discover {publicProperties.length}+ listings worldwide
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80">
            <PropertyFilters filters={filters} onChange={setFilters} onClear={clearFilters} />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search by city, area, or keyword..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setMobileFilters(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium"
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
              <select
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                className="filter-select w-auto min-w-[140px]"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="beds">Most bedrooms</option>
              </select>
              <div
                className="inline-flex shrink-0 items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5"
                role="group"
                aria-label="View layout"
              >
                <button
                  type="button"
                  onClick={() => setLayout('grid')}
                  aria-label="Grid view"
                  aria-pressed={layout === 'grid'}
                  className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                    layout === 'grid'
                      ? 'bg-brand-500 text-white shadow-sm'
                      : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  <LayoutGrid size={18} strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('list')}
                  aria-label="List view"
                  aria-pressed={layout === 'list'}
                  className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                    layout === 'list'
                      ? 'bg-brand-500 text-white shadow-sm'
                      : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  <List size={18} strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-500 mb-6">
            <span className="font-semibold text-slate-900 dark:text-white">{filtered.length}</span> properties found
          </p>

          <PropertyGrid properties={filtered} layout={layout} />
        </div>
      </div>

      <AnimatePresence>
        {mobileFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setMobileFilters(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed left-0 top-0 h-full w-80 max-w-[85vw] z-50 bg-white dark:bg-slate-900 p-6 overflow-y-auto lg:hidden"
            >
              <PropertyFilters filters={filters} onChange={setFilters} onClear={clearFilters} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
