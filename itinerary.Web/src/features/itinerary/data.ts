import { createMemoryStore } from '@/lib/memoryStore'

export type ActivityKind = 'sight' | 'food' | 'transport' | 'stay'

export interface Activity {
  id: string
  /** Zero-based day of the trip. */
  day: number
  /** 24-hour HH:mm */
  time: string
  title: string
  place: string
  kind: ActivityKind
  /** [latitude, longitude]. Activities without it are listed but not pinned. */
  position?: [number, number]
}

const at = (
  day: number,
  time: string,
  kind: ActivityKind,
  title: string,
  place: string,
  position: [number, number],
): Activity => ({ id: `${day}-${time}`, day, time, kind, title, place, position })

const jaipur: Activity[] = [
  at(0, '11:00', 'transport', 'Arrive by train', 'Jaipur Junction', [26.9196, 75.788]),
  at(0, '13:00', 'food', 'Lunch in the old city', 'Johari Bazaar', [26.9196, 75.8267]),
  at(0, '11:45', 'stay', 'Check in', 'Bani Park haveli', [26.93, 75.793]),
  at(0, '17:30', 'sight', 'Museum at dusk', 'Albert Hall Museum', [26.9118, 75.8195]),
  at(1, '08:30', 'sight', 'Fort before the crowds', 'Amber Fort', [26.9855, 75.8513]),
  at(1, '11:30', 'sight', 'Stepwell stop', 'Panna Meena ka Kund', [26.9917, 75.8546]),
  at(1, '17:00', 'sight', 'Sunset over the city', 'Nahargarh Fort', [26.9373, 75.8155]),
  at(2, '09:30', 'sight', 'Palace tour', 'City Palace', [26.9258, 75.8237]),
  at(2, '11:30', 'sight', 'Observatory visit', 'Jantar Mantar', [26.9248, 75.8246]),
  at(2, '15:00', 'sight', 'Palace of Winds', 'Hawa Mahal', [26.9239, 75.8267]),
  at(3, '10:00', 'sight', 'Morning photos', 'Patrika Gate', [26.8406, 75.8]),
  at(3, '14:00', 'transport', 'Depart', 'Jaipur Junction', [26.9196, 75.788]),
]

export const itineraryStore = createMemoryStore<Activity[]>((tripId) =>
  tripId === 'sample' ? jaipur : [],
)
