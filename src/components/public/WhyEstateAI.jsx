import { motion } from 'framer-motion'
import { Bot, Search, Zap, MessageCircle } from 'lucide-react'
import Card from '../ui/Card'

const items = [
  { icon: Bot, title: 'AI recommendations', desc: 'Get personalized property matches based on natural language — not just filters.' },
  { icon: Search, title: 'Smart search', desc: 'Describe your dream home in plain words. Our AI understands location, budget, and lifestyle.' },
  { icon: Zap, title: 'Instant matching', desc: 'See relevant listings in seconds with AI-scored relevance and price insights.' },
  { icon: MessageCircle, title: 'WhatsApp support', desc: 'Connect with agents instantly via WhatsApp from any property page.' },
]

export default function WhyEstateAI() {
  return (
    <section className="py-20 lg:py-28 bg-slate-100/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Estate AI?</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            The smartest way to find property — powered by AI, designed for modern buyers.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Card hover className="p-6 h-full">
                  <div className="p-3 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 w-fit mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
