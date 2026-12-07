import { Page } from '@/components/layout/Page'
import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'
import { ChatPanel } from '@/features/assistant'

export function AssistantPage() {
  return (
    <Page className="max-w-3xl">
      <PageHeader title="Trip assistant" description="Ask for ideas while you plan." />
      <Card className="flex h-[max(24rem,calc(100dvh-21rem))] flex-col overflow-hidden">
        <ChatPanel />
      </Card>
    </Page>
  )
}
