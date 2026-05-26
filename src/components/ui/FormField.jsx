import Input from './Input'
import { cn } from '../../utils/formatters'

export default function FormField({
  label,
  id,
  error,
  hint,
  icon = null,
  className,
  ...inputProps
}) {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <Input id={id} icon={icon} {...inputProps} />
      {error && <p className="text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  )
}
