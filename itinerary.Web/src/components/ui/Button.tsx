import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'
import { buttonStyles, type ButtonStyle } from './buttonStyles'

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & ButtonStyle) {
  return <button type={type} className={cn(buttonStyles({ variant, size }), className)} {...props} />
}
