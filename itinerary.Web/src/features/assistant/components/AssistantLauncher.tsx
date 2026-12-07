import { Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ChatPanel } from './ChatPanel'

/** Floating button that opens the assistant. Phones use the bottom tab instead. */
export function AssistantLauncher() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed right-6 bottom-6 z-[1200] flex flex-col items-end gap-3 max-md:hidden">
      {open && (
        <Card className="flex h-[min(30rem,70dvh)] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden shadow-float">
          <h2 className="border-b border-line px-4 py-3 text-base">Trip assistant</h2>
          <ChatPanel />
        </Card>
      )}
      <Button
        size="icon"
        className="size-14 shadow-float"
        aria-expanded={open}
        aria-label={open ? 'Close assistant' : 'Open assistant'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X className="size-6" /> : <Sparkles className="size-6" />}
      </Button>
    </div>
  )
}
