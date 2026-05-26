import PropertyCard from './PropertyCard'

export default function PropertyGrid({ properties, layout = 'grid' }) {
  if (properties.length === 0) {
    return (
      <div className="text-center py-20 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
        <p className="text-lg font-medium text-slate-700 dark:text-slate-300">No properties found</p>
        <p className="text-sm text-slate-500 mt-1">Try adjusting your filters or search query</p>
      </div>
    )
  }

  if (layout === 'list') {
    return (
      <div className="space-y-6">
        {properties.map((p, i) => (
          <PropertyCard key={p.id} property={p} index={i} layout="list" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {properties.map((p, i) => (
        <PropertyCard key={p.id} property={p} index={i} />
      ))}
    </div>
  )
}
