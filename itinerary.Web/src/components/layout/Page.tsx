import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** The standard content width and padding for app screens. */
export function Page({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-6xl px-4 py-8 md:py-12', className)} {...props} />
}
