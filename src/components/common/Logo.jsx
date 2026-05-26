import { Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/formatters'

/**
 * @param {'auto' | 'light' | 'dark'} variant
 * - light: white "Estate" text for dark backgrounds (auth sidebar)
 * - dark: dark "Estate" text for light backgrounds
 * - auto: follows theme (dark: white)
 */
export default function Logo({ size = 'md', showText = true, variant = 'auto' }) {
  const iconSize = size === 'sm' ? 20 : size === 'lg' ? 28 : 24
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'

  const estateTextClass =
    variant === 'light'
      ? 'text-white'
      : variant === 'dark'
        ? 'text-slate-900'
        : 'text-slate-900 dark:text-white'

  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 group shrink-0"
      aria-label="Estate AI home"
    >
      <div className="shrink-0 p-2 rounded-xl bg-gradient-to-br from-brand-600 to-cyan-500 text-white shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 transition-shadow">
        <Building2 size={iconSize} />
      </div>
      {showText && (
        <span className={cn(textSize, 'font-bold whitespace-nowrap leading-none', estateTextClass)}>
          Estate
          <span className="gradient-text">AI</span>
        </span>
      )}
    </Link>
  )
}
