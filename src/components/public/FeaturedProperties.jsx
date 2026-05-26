import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import PropertyCard from './PropertyCard'
import Button from '../ui/Button'

export default function FeaturedProperties({ properties, title = 'Featured properties', limit = 6 }) {
  const featured = properties.filter((p) => p.featured).slice(0, limit)

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl lg:text-4xl font-bold">{title}</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Hand-picked listings recommended by our AI</p>
          </motion.div>
          <Link to="/properties">
            <Button variant="outline" icon={ArrowRight} iconPosition="right">View all</Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
