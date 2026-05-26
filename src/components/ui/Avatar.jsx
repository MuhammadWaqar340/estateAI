import { cn, getInitials } from '../../utils/formatters'

export default function Avatar({ src, name, size = 'md', className }) {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base', xl: 'w-16 h-16 text-lg' }

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Avatar'}
        className={cn('rounded-full object-cover ring-2 ring-white dark:ring-slate-800', sizes[size], className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center font-semibold text-white',
        sizes[size],
        className,
      )}
    >
      {getInitials(name || 'U')}
    </div>
  )
}
