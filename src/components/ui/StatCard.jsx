import { TrendingUp, TrendingDown } from 'lucide-react'
import { motion } from 'framer-motion'
import Card from './Card'
import { cn, formatPercent } from '../../utils/formatters'

export default function StatCard({ label, value, change, icon: Icon, index = 0 }) {
  const isPositive = change >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <Card className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{label}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
            {change !== undefined && (
              <div className={cn('flex items-center gap-1 mt-2 text-xs font-medium', isPositive ? 'text-emerald-500' : 'text-red-500')}>
                {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {formatPercent(change)} vs last month
              </div>
            )}
          </div>
          {Icon && (
            <motion.div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
              <Icon size={20} />
            </motion.div>
          )}
        </div>
      </Card>
    </motion.div>
  )
}
