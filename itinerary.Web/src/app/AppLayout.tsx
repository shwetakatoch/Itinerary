import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { BottomNav } from '@/components/layout/BottomNav'
import { Footer } from '@/components/layout/Footer'
import { TopNav } from '@/components/layout/TopNav'
import { AssistantLauncher } from '@/features/assistant'

export function AppLayout() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-dvh flex-col pb-16 md:pb-0">
      <TopNav />
      <main className="flex-1">
        <Outlet />
      </main>
      {pathname === '/' && <Footer />}
      {pathname !== '/assistant' && <AssistantLauncher />}
      <BottomNav />
      <ScrollRestoration />
    </div>
  )
}
