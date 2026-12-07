import { Backpack, MapPin, Wallet, type LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/cn'
import { formatMoney } from '@/lib/format'
import { Balloon } from './HeroScene'
import { ItineraryPreview } from './Previews'

function FloatingChip({
  icon: Icon,
  label,
  value,
  className,
}: {
  icon: LucideIcon
  label: string
  value: string
  className: string
}) {
  return (
    <Card className={cn('absolute flex animate-float items-center gap-3 p-3 pr-4 shadow-float', className)}>
      <span className="grid size-9 place-items-center rounded-control bg-tint text-primary">
        <Icon className="size-4" aria-hidden />
      </span>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="font-display text-sm font-semibold">{value}</p>
      </div>
    </Card>
  )
}

/** The itinerary preview, surrounded by examples of what else the app tracks. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="lg:rotate-3">
        <ItineraryPreview />
      </div>
      <Balloon className="-top-16 -right-4 w-16 sm:-right-8 sm:w-20 xl:-right-16" />
      <FloatingChip
        icon={MapPin}
        label="Next stop"
        value="Amber Fort"
        className="top-16 -left-20 max-sm:hidden"
      />
      <FloatingChip
        icon={Wallet}
        label="Spent so far"
        value={formatMoney(21249)}
        className="-right-3 bottom-24 xl:-right-14 [animation-delay:-2s] max-sm:hidden"
      />
      <FloatingChip
        icon={Backpack}
        label="Packing"
        value="4 of 10 done"
        className="-bottom-8 -left-10 [animation-delay:-4s] max-sm:hidden"
      />
    </div>
  )
}
