import { createMemoryStore } from '@/lib/memoryStore'

export const categories = ['Stay', 'Transport', 'Food', 'Activities', 'Other'] as const
export type Category = (typeof categories)[number]

export interface Expense {
  id: string
  title: string
  category: Category
  amount: number
}

export interface Budget {
  limit: number
  expenses: Expense[]
}

const sample: Budget = {
  limit: 40000,
  expenses: [
    { id: '1', title: 'Haveli stay, 3 nights', category: 'Stay', amount: 10500 },
    { id: '2', title: 'Delhi–Jaipur train, return', category: 'Transport', amount: 3200 },
    { id: '3', title: 'Auto and cab rides', category: 'Transport', amount: 1800 },
    { id: '4', title: 'Thali lunch', category: 'Food', amount: 850 },
    { id: '5', title: 'Rajasthani dinner', category: 'Food', amount: 2400 },
    { id: '6', title: 'Fort and palace tickets', category: 'Activities', amount: 2100 },
    { id: '7', title: 'Mobile data recharge', category: 'Other', amount: 399 },
  ],
}

export const budgetStore = createMemoryStore<Budget>((tripId) =>
  tripId === 'sample' ? sample : { limit: 0, expenses: [] },
)
