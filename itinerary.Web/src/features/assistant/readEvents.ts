export interface ServerEvent {
  event: string
  data: string
}

/**
 * Reads a Server-Sent Events stream. The browser's EventSource only does GET,
 * and we need to POST the conversation, so we read the response ourselves.
 */
export async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<ServerEvent> {
  const reader = body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  for (;;) {
    const { done, value } = await reader.read()
    if (done) return

    // A network chunk can end in the middle of an event, so keep the unfinished part.
    buffer += decoder.decode(value, { stream: true })
    const blocks = buffer.split(/\r?\n\r?\n/)
    buffer = blocks.pop() ?? ''

    for (const block of blocks) {
      let event = 'message'
      const data: string[] = []

      for (const line of block.split(/\r?\n/)) {
        if (line.startsWith('event:')) event = line.slice(6).trim()
        if (line.startsWith('data:')) data.push(line.slice(5).trimStart())
      }

      if (data.length > 0) yield { event, data: data.join('\n') }
    }
  }
}
