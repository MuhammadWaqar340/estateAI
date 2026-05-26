import { Link } from 'react-router-dom'
import { MapPin, Bed, Bath } from 'lucide-react'
import { getPropertyById } from '../../data/publicProperties'
import { formatCurrency } from '../../utils/formatters'

export default function RecommendationCard({ propertyId }) {
  const property = getPropertyById(propertyId)
  if (!property) return null

  return (
    <Link
      to={`/properties/${property.id}`}
      className="flex gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-brand-500/40 hover:shadow-md transition-all group"
    >
      <img
        src={property.image}
        alt={property.title}
        className="w-20 h-20 rounded-lg object-cover shrink-0"
      />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-sm text-slate-900 dark:text-white line-clamp-1 group-hover:text-brand-600 dark:group-hover:text-brand-400">
          {property.title}
        </p>
        <p className="text-brand-600 dark:text-brand-400 font-bold text-sm mt-0.5">
          {formatCurrency(property.price)}
        </p>
        <p className="flex items-center gap-1 text-xs text-slate-500 mt-1">
          <MapPin size={12} /> {property.area}, {property.city}
        </p>
        <div className="flex gap-3 text-xs text-slate-500 mt-1">
          {property.bedrooms > 0 && <span className="flex items-center gap-0.5"><Bed size={12} /> {property.bedrooms}</span>}
          {property.bathrooms > 0 && <span className="flex items-center gap-0.5"><Bath size={12} /> {property.bathrooms}</span>}
        </div>
      </div>
    </Link>
  )
}
