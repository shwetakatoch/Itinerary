export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
}

/** The seam for a real chatbot: implement this and export it as assistantClient. */
export interface AssistantClient {
  reply(history: ChatMessage[]): Promise<string>
}

const canned: [RegExp, string][] = [
  [
    /pack|bring|wear/i,
    'Carry a photo ID such as Aadhaar, comfortable walking shoes, sunscreen and a power bank. Add woollens for the hills or a rain jacket for the monsoon.',
  ],
  [
    /budget|cost|money|spend/i,
    'For a 4-day Jaipur trip for one, around ₹25,000 to ₹40,000 is a comfortable starting point. Split it into stay, transport, food and activities, and keep about 10% spare.',
  ],
  [
    /day|plan|itinerary|trip/i,
    'Try Amber Fort in the morning, a long thali lunch, then Hawa Mahal and Johari Bazaar in the afternoon.',
  ],
]

/** Stand-in with fixed answers. Nothing is sent anywhere. */
export const assistantClient: AssistantClient = {
  async reply(history) {
    const question = history.at(-1)?.text ?? ''
    await new Promise((resolve) => setTimeout(resolve, 500))

    return (
      canned.find(([pattern]) => pattern.test(question))?.[1] ??
      'I am a demo assistant for now. Try asking about your itinerary, budget or packing.'
    )
  },
}
