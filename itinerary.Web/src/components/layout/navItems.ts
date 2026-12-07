import { House, Map, Sparkles } from 'lucide-react'

export const navItems = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/trips', label: 'My trips', icon: Map, end: false },
  { to: '/assistant', label: 'Assistant', icon: Sparkles, end: false },
]
