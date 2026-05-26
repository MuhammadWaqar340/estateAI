import { motion } from 'framer-motion'
import Card from '../ui/Card'
import { publicTestimonials } from '../../data/publicChat'

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-14">Loved by property hunters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {publicTestimonials.map((t, i) => (
            <motion.div key={t.author} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card glass className="p-6 h-full">
                <p className="text-slate-600 dark:text-slate-300 italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <img src={t.avatar} alt={t.author} className="w-11 h-11 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-sm">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.location}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
