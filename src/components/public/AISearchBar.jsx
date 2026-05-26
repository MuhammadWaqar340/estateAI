import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Search, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'

const suggestions = [
  '5 marla house in DHA Lahore',
  'Apartment under 1.2 crore in Gulberg',
  'Luxury villa in Beverly Hills',
  'Waterfront apartment in Miami',
]

export default function AISearchBar({ large = false, initialQuery = '' }) {
  const [query, setQuery] = useState(initialQuery)
  const navigate = useNavigate()

  const handleSearch = (q = query) => {
    const trimmed = q.trim()
    if (!trimmed) return
    navigate(`/chat?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <div className={large ? 'w-full max-w-3xl mx-auto' : 'w-full'}>
      <motion.div
        className={`relative rounded-2xl border border-brand-500/30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-xl shadow-brand-500/10 ${large ? 'p-2' : 'p-1.5'}`}
        whileHover={{ scale: 1.01 }}
      >
        <div className="flex items-center gap-2 px-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-brand-600 to-cyan-500 text-white shrink-0">
            <Sparkles size={large ? 20 : 16} />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Try: 5 marla house in DHA Lahore or Apartment under 1 crore..."
            className={`flex-1 bg-transparent border-0 outline-none text-slate-900 dark:text-white placeholder:text-slate-400 ${large ? 'py-4 text-base' : 'py-2.5 text-sm'}`}
          />
          <Button
            onClick={() => handleSearch()}
            icon={large ? ArrowRight : Search}
            iconPosition={large ? 'right' : 'left'}
            size={large ? 'lg' : 'md'}
          >
            {large ? 'Search with AI' : 'Search'}
          </Button>
        </div>
      </motion.div>

      {large && (
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => { setQuery(s); handleSearch(s) }}
              className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
