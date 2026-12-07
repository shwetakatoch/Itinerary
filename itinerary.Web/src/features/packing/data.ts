import { createMemoryStore } from '@/lib/memoryStore'

export const groups = ['Documents', 'Clothing', 'Toiletries', 'Tech', 'Other'] as const
export type Group = (typeof groups)[number]

export interface PackingItem {
  id: string
  name: string
  group: Group
  packed: boolean
}

const item = (group: Group, name: string, packed = false): PackingItem => ({
  id: name,
  name,
  group,
  packed,
})

const sample: PackingItem[] = [
  item('Documents', 'Aadhaar card', true),
  item('Documents', 'Train e-ticket', true),
  item('Documents', 'Hotel booking'),
  item('Clothing', 'Walking shoes', true),
  item('Clothing', 'Light woollens'),
  item('Clothing', 'Cotton kurtas'),
  item('Toiletries', 'Toothbrush'),
  item('Toiletries', 'Sunscreen'),
  item('Tech', 'Phone charger', true),
  item('Tech', 'Power bank'),
]

export const packingStore = createMemoryStore<PackingItem[]>((tripId) =>
  tripId === 'sample' ? sample : [],
)
