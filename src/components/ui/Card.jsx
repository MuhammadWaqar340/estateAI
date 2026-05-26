import { cn } from '../../utils/formatters'

export default function Card({ children, className, hover = false, glass = false, ...props }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/80 shadow-sm',
        glass && 'glass',
        hover && 'transition-all duration-300 hover:shadow-md hover:border-brand-500/30 hover:-translate-y-0.5',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
