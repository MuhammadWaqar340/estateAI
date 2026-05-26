import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Bed, Bath, Maximize, Heart } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatCurrency, cn } from '../../utils/formatters'

export default function PropertyCard({ property, index = 0, layout = 'grid' }) {
  const [fav, setFav] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        'group rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-500/30 transition-all duration-300',
        layout === 'list' && 'flex flex-col sm:flex-row',
      )}
    >
      <div className={cn('relative overflow-hidden', layout === 'list' ? 'sm:w-80 shrink-0' : 'aspect-[4/3]')}>
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <button
          type="button"
          onClick={() => setFav(!fav)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-slate-900/90 shadow-md hover:scale-110 transition-transform"
        >
          <Heart size={18} className={fav ? 'fill-red-500 text-red-500' : 'text-slate-600'} />
        </button>
        {property.featured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-500 text-white">
            Featured
          </span>
        )}
        <p className="absolute bottom-3 left-3 text-xl font-bold text-white drop-shadow-lg">
          {formatCurrency(property.price)}
        </p>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <Badge status={property.type} />
            <h3 className="font-semibold text-slate-900 dark:text-white mt-2 line-clamp-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
              {property.title}
            </h3>
          </div>
        </div>

        <p className="flex items-center gap-1.5 text-sm text-slate-500 mb-4">
          <MapPin size={14} className="shrink-0 text-brand-500" />
          {property.area}, {property.city}
        </p>

        <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400 mb-5">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1"><Bed size={15} /> {property.bedrooms}</span>
          )}
          {property.bathrooms > 0 && (
            <span className="flex items-center gap-1"><Bath size={15} /> {property.bathrooms}</span>
          )}
          <span className="flex items-center gap-1"><Maximize size={15} /> {property.areaSize}</span>
        </div>

        <Link to={`/properties/${property.id}`} className="mt-auto">
          <Button variant="outline" className="w-full">View details</Button>
        </Link>
      </div>
    </motion.article>
  )
}
