import { CalendarDays, Check, ListChecks, Map, Route, Sparkles, Wallet } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Card } from '@/components/ui/Card'
import { SAMPLE_TRIP_ID } from '@/features/trips'
import { cn } from '@/lib/cn'
import { AskBox } from './landing/AskBox'
import { HeroScene } from './landing/HeroScene'
import { HeroVisual } from './landing/HeroVisual'
import { BudgetPreview, PackingPreview } from './landing/Previews'

const features = [
  { icon: CalendarDays, title: 'Day-by-day timeline', text: 'Give every day a shape, from the first train to the last chai.' },
  { icon: Map, title: 'Route on a map', text: 'Stops are numbered and connected, so you see the walk before you take it.' },
  { icon: Wallet, title: 'Budget at a glance', text: 'Log costs and see where the money goes.' },
  { icon: ListChecks, title: 'Packing list', text: 'Tick things off as they go into the bag.' },
  { icon: Sparkles, title: 'Trip assistant', text: 'A chat helper for ideas. In preview, with demo answers.' },
  { icon: Route, title: 'Sample trip', text: 'Explore a ready-made Jaipur plan before building yours.' },
]

const steps = [
  ['Create a trip', 'Name it, pick a destination and set the dates.'],
  ['Fill the days', 'Add activities, meals, stays and transport.'],
  ['Get ready', 'Check the budget and pack from your list.'],
]

function Showcase({
  eyebrow,
  title,
  points,
  preview,
  flip,
}: {
  eyebrow: string
  title: ReactNode
  points: string[]
  preview: ReactNode
  flip?: boolean
}) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2">
      <div className="grid justify-items-start gap-5">
        <Badge>{eyebrow}</Badge>
        <h2 className="text-title">{title}</h2>
        <ul className="grid gap-3">
          {points.map((point) => (
            <li key={point} className="flex gap-3 text-muted">
              <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className={cn('rounded-panel bg-tint p-6 sm:p-10', flip && 'md:order-first')}>
        {preview}
      </div>
    </section>
  )
}

const accent = 'font-medium text-primary italic'

export function LandingPage() {
  return (
    <>
      <section className="relative isolate -mt-19 rounded-b-[3rem] bg-tint pt-19">
        <HeroScene />
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-14 md:py-20 lg:grid-cols-[6fr_5fr]">
          <div className="grid grid-cols-1 justify-items-start gap-6">
            <Badge>
              <Route className="size-4 text-primary" aria-hidden />
              Itinerary planner
            </Badge>
            <h1 className="text-display">
              Plan every day of your next <em className={accent}>adventure</em>
            </h1>
            <p className="max-w-lg text-lg text-muted">
              Your days, route, budget and packing list together, so the trip feels easy before it
              starts.
            </p>
            <div className="w-full">
              <AskBox />
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/trips" className={buttonStyles({ size: 'lg' })}>
                Start planning
              </Link>
              <Link
                to={`/trips/${SAMPLE_TRIP_ID}`}
                className={buttonStyles({ variant: 'secondary', size: 'lg' })}
              >
                See a sample trip
              </Link>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mx-auto max-w-2xl text-center text-title">
          Every detail of the trip, in one <em className={accent}>place</em>
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="grid">
              <Card className="p-6">
                <span className="grid size-12 place-items-center rounded-control bg-tint text-primary">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <Showcase
        eyebrow="Budget"
        title={
          <>
            Know what the trip <em className={accent}>costs</em>
          </>
        }
        points={['Set a limit for the trip', 'Group spending by category', 'See what is left']}
        preview={<BudgetPreview />}
      />
      <Showcase
        flip
        eyebrow="Packing"
        title={
          <>
            Leave nothing <em className={accent}>behind</em>
          </>
        }
        points={['Group items your way', 'Track progress as you pack', 'Add last-minute things fast']}
        preview={<PackingPreview />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-title">How it works</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map(([title, text], index) => (
            <li key={title} className="grid">
              <Card className="p-6">
                <span className="grid size-10 place-items-center rounded-full border-2 border-primary font-display font-semibold">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid justify-items-center gap-6 rounded-panel bg-tint px-6 py-14 text-center">
          <h2 className="text-title">
            Your next trip starts <em className={accent}>now</em>
          </h2>
          <Link to="/trips" className={buttonStyles({ size: 'lg' })}>
            Plan a trip
          </Link>
        </div>
      </section>
    </>
  )
}
