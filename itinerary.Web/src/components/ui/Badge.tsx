import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** The pill used for eyebrows, counts and tags. */
export function Badge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[0.8125rem] font-medium',
        className,
      )}
      {...props}
    />
  )
}
