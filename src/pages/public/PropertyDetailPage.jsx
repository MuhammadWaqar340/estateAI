import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin, Bed, Bath, Maximize, Calendar, Car, Home, Check,
  MessageCircle, Phone, ArrowLeft, Sparkles, Heart,
} from 'lucide-react'
import { getPropertyById, getSimilarProperties } from '../../data/publicProperties'
import PropertyCard from '../../components/public/PropertyCard'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { formatCurrency } from '../../utils/formatters'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const property = getPropertyById(id)
  const [activeImage, setActiveImage] = useState(0)
  const [fav, setFav] = useState(false)

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Property not found</h1>
        <Link to="/properties"><Button>Back to listings</Button></Link>
      </div>
    )
  }

  const similar = getSimilarProperties(property)
  const images = property.images || [property.image]
  const whatsappMsg = encodeURIComponent(`Hi, I'm interested in: ${property.title} - ${property.location}`)
  const whatsappUrl = `https://wa.me/${property.agent.phone.replace(/\D/g, '')}?text=${whatsappMsg}`

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12">
      <Link to="/properties" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600 mb-6">
        <ArrowLeft size={16} /> Back to listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] mb-3">
              <img src={images[activeImage]} alt={property.title} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setFav(!fav)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/90 dark:bg-slate-900/90 shadow-lg"
              >
                <Heart size={22} className={fav ? 'fill-red-500 text-red-500' : ''} />
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    activeImage === i ? 'border-brand-500' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          <section>
            <div className="flex flex-wrap items-start gap-3 mb-4">
              <Badge status={property.type} />
              <Badge status={property.status} />
              {property.featured && <span className="text-xs font-semibold text-brand-600">Featured</span>}
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{property.title}</h1>
            <p className="flex items-center gap-2 text-slate-500 text-lg">
              <MapPin size={20} className="text-brand-500" />
              {property.location}
            </p>
            <p className="text-3xl font-bold text-brand-600 dark:text-brand-400 mt-4">
              {formatCurrency(property.price)}
            </p>
          </section>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Overview</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {property.bedrooms > 0 && (
                <Stat icon={Bed} label="Bedrooms" value={property.bedrooms} />
              )}
              {property.bathrooms > 0 && (
                <Stat icon={Bath} label="Bathrooms" value={property.bathrooms} />
              )}
              <Stat icon={Maximize} label="Area" value={property.areaSize} />
              {property.yearBuilt && <Stat icon={Calendar} label="Built" value={property.yearBuilt} />}
              {property.parking > 0 && <Stat icon={Car} label="Parking" value={property.parking} />}
              <Stat icon={Home} label="Furnished" value={property.furnished ? 'Yes' : 'No'} />
            </div>
            <p className="text-slate-600 dark:text-slate-400 mt-6 leading-relaxed">{property.description}</p>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Features & amenities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.amenities.map((a) => (
                <div key={a} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  {a}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Location</h2>
            <div className="aspect-video rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700">
              <div className="text-center text-slate-500">
                <MapPin size={40} className="mx-auto mb-2 text-brand-500" />
                <p className="font-medium">{property.area}, {property.city}</p>
                <p className="text-sm mt-1">Map integration coming soon</p>
              </div>
            </div>
          </Card>

          {similar.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-6">Similar properties</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {similar.map((p, i) => (
                  <PropertyCard key={p.id} property={p} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Contact agent</h3>
              <div className="flex items-center gap-3 mb-6">
                <img
                  src={property.agent.avatar}
                  alt={property.agent.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{property.agent.name}</p>
                  <p className="text-xs text-slate-500">{property.agent.company}</p>
                </div>
              </div>
              <div className="space-y-3">
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  <Button className="w-full" icon={MessageCircle}>WhatsApp</Button>
                </a>
                <a href={`tel:${property.agent.phone}`}>
                  <Button variant="outline" className="w-full" icon={Phone}>Call agent</Button>
                </a>
              </div>
            </Card>

            <Card glass className="p-6 border-brand-500/20">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={18} className="text-brand-500" />
                <h3 className="font-semibold">AI says</h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                This {property.type.toLowerCase()} in {property.area} matches buyers looking for{' '}
                {property.bedrooms > 0 ? `${property.bedrooms}-bed ` : ''}
                properties around {formatCurrency(property.price)}.
              </p>
              <Link to={`/chat?q=${encodeURIComponent(`Tell me more about ${property.title}`)}`}>
                <Button variant="outline" className="w-full" size="sm" icon={Sparkles}>
                  Ask AI about this property
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
      <Icon size={20} className="mx-auto text-brand-500 mb-1" />
      <p className="text-xs text-slate-500">{label}</p>
      <p className="font-semibold text-sm mt-0.5">{value}</p>
    </div>
  )
}
