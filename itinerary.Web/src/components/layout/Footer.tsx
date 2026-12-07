import { MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { FooterScene } from './FooterScene'
import { Logo } from './Logo'
import { navItems } from './navItems'

const columns = [
  { title: 'Explore', links: navItems },
  {
    title: 'Sample trip',
    links: [
      { to: '/trips/sample', label: 'Itinerary' },
      { to: '/trips/sample/budget', label: 'Budget' },
      { to: '/trips/sample/packing', label: 'Packing list' },
    ],
  },
]

const destinations = ['Jaipur', 'Udaipur', 'Munnar', 'Goa', 'Ladakh', 'Varanasi', 'Hampi', 'Darjeeling']

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-10">
      <FooterScene />
      {/* -mt-px hides the seam between the illustration and the panel. */}
      <div className="-mt-px bg-footer text-footer-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_2fr]">
          <div className="grid content-start justify-items-start gap-3">
            <Logo />
            <p className="max-w-xs text-footer-muted">
              Plan every day of your trip across India, from the hills to the backwaters.
            </p>
          </div>

          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-3 text-base">{title}</h2>
              <ul className="grid gap-2 text-footer-muted">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="hover:text-footer-ink hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="mb-3 text-base">Trip ideas</h2>
            <ul className="grid grid-cols-2 gap-2 text-footer-muted">
              {destinations.map((destination) => (
                <li key={destination} className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-[#f6b58b]" aria-hidden />
                  {destination}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mx-auto max-w-6xl border-t border-white/15 px-4 py-5 text-sm text-footer-muted">
          © {year} Itinerary · Made for travellers in India
        </p>
      </div>
    </footer>
  )
}
