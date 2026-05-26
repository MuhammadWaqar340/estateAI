import { useState, useMemo } from 'react'
import {
  LayoutGrid, List, MapPin, Bed, Bath, Maximize, Star, Filter,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHeader from '../components/common/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { properties } from '../data/properties'
import { PROPERTY_TYPES, PROPERTY_STATUSES } from '../utils/constants'
import { useDebounce } from '../hooks/useDebounce'
import { formatCurrency, cn } from '../utils/formatters'

export default function PropertiesPage() {
  const [viewMode, setViewMode] = useState('grid')
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const debouncedSearch = useDebounce(search)

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch =
        !debouncedSearch ||
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.location.toLowerCase().includes(debouncedSearch.toLowerCase())
      const matchesType = typeFilter === 'all' || p.type === typeFilter
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter
      return matchesSearch && matchesType && matchesStatus
    })
  }, [debouncedSearch, typeFilter, statusFilter])

  return (
    <div>
      <PageHeader
        title="Properties"
        description={`${filtered.length} listings in your inventory`}
        action={
          <Button icon={Star} variant="outline">Add property</Button>
        }
      />

      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="flex-1">
          <Input
            placeholder="Search by title or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200"
            >
              <option value="all">All types</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200"
            >
              <option value="all">All statuses</option>
              {PROPERTY_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={cn(
                'p-2.5 transition-colors',
                viewMode === 'grid'
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800',
              )}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={cn(
                'p-2.5 transition-colors',
                viewMode === 'table'
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800',
              )}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card hover className="overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                  {property.featured && (
                    <span className="absolute top-3 left-3 px-2 py-1 rounded-lg bg-brand-600 text-white text-xs font-medium flex items-center gap-1">
                      <Star size={12} /> Featured
                    </span>
                  )}
                  <Badge status={property.status} className="absolute top-3 right-3">
                    {property.status}
                  </Badge>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-slate-900 dark:text-white">{property.title}</h3>
                    <Badge variant="brand">{property.type}</Badge>
                  </div>
                  <p className="text-lg font-bold text-brand-600 dark:text-brand-400 mb-2">
                    {formatCurrency(property.price)}
                  </p>
                  <p className="text-sm text-slate-500 flex items-center gap-1 mb-3">
                    <MapPin size={14} /> {property.location}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                    {property.bedrooms > 0 && (
                      <span className="flex items-center gap-1"><Bed size={14} /> {property.bedrooms}</span>
                    )}
                    {property.bathrooms > 0 && (
                      <span className="flex items-center gap-1"><Bath size={14} /> {property.bathrooms}</span>
                    )}
                    <span className="flex items-center gap-1"><Maximize size={14} /> {property.area}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-3">Listed {property.listedAt}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Property</th>
                  <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Type</th>
                  <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Price</th>
                  <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Location</th>
                  <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Beds/Baths</th>
                  <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Area</th>
                  <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Status</th>
                  <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Listed</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((property) => (
                  <tr
                    key={property.id}
                    className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/30"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{property.title}</p>
                          {property.featured && (
                            <span className="text-xs text-brand-500">Featured</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-300">{property.type}</td>
                    <td className="p-4 font-medium text-slate-900 dark:text-white">
                      {formatCurrency(property.price)}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-300 max-w-[200px] truncate">
                      {property.location}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-300">
                      {property.bedrooms > 0 ? `${property.bedrooms}/${property.bathrooms}` : '—'}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-300">{property.area}</td>
                    <td className="p-4"><Badge status={property.status}>{property.status}</Badge></td>
                    <td className="p-4 text-slate-500">{property.listedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500">No properties match your filters.</div>
      )}
    </div>
  )
}
