import { cn } from '@/lib/cn'

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'border border-line bg-surface text-ink hover:bg-tint',
  ghost: 'text-ink hover:bg-tint',
  danger: 'text-muted hover:bg-rose hover:text-danger',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-13 px-7 text-base',
  icon: 'size-10',
}

export interface ButtonStyle {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

/** Shared by <Button> and by links that should look like buttons. */
export const buttonStyles = ({ variant = 'primary', size = 'md' }: ButtonStyle = {}) =>
  cn(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium transition-colors',
    'disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
  )
