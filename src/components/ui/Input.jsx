import { Search } from 'lucide-react'
import { cn } from '../../utils/formatters'

export default function Input({ icon: Icon = Search, className, ...props }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
      )}
      <input
        className={cn(
          'w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700',
          'bg-white dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 text-sm',
          'placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/50',
          'transition-all duration-200',
          !Icon && 'pl-4',
          className,
        )}
        {...props}
      />
    </div>
  )
}
