import { cn } from '../../utils/formatters'
import { STATUS_COLORS } from '../../utils/constants'

export default function Badge({ children, status, className, variant }) {
  const colorClass = status
    ? STATUS_COLORS[status] || 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30'
    : variant === 'brand'
      ? 'bg-brand-500/15 text-brand-600 dark:text-brand-400 border-brand-500/30'
      : 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30'

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        colorClass,
        className,
      )}
    >
      {children}
    </span>
  )
}
