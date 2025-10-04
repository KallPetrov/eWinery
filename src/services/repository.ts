// Simple in-memory repositories to abstract CRUD and prepare for easy switch to API/Supabase
// NOTE: This is a light scaffold. Replace implementations with real API calls later.

export type ID = number

export interface Repository<T extends { id: ID }> {
  list: () => Promise<T[]>
  get: (id: ID) => Promise<T | undefined>
  create: (data: Omit<T, 'id'>) => Promise<T>
  update: (id: ID, data: Omit<T, 'id'>) => Promise<T>
  remove: (id: ID) => Promise<void>
  setAll?: (items: T[]) => void // helper for seeding/tests
}

function createMemoryRepo<T extends { id: ID }>(seed: T[] = []): Repository<T> {
  let items: T[] = [...seed]
  const nextId = () => Math.max(0, ...items.map(i => i.id)) + 1
  return {
    list: async () => [...items],
    get: async (id) => items.find(i => i.id === id),
    create: async (data) => { const item = { id: nextId(), ...(data as any) } as T; items = [...items, item]; return item },
    update: async (id, data) => { items = items.map(i => i.id === id ? ({ id, ...(data as any) }) as T : i); const it = items.find(i=>i.id===id)!; return it },
    remove: async (id) => { items = items.filter(i => i.id !== id) },
    setAll: (all: T[]) => { items = [...all] }
  }
}

// Example domain-specific repos (seed with empty arrays for now). Import your domain types as needed later.
// You can extend this by importing types from src/types/domain and providing concrete repos.
export const repos = {
  activities: createMemoryRepo<any>([]),
  parcels: createMemoryRepo<any>([]),
  items: createMemoryRepo<any>([]),
  batches: createMemoryRepo<any>([]),
  orders: createMemoryRepo<any>([]),
  users: createMemoryRepo<any>([]),
  assets: createMemoryRepo<any>([]),
  tickets: createMemoryRepo<any>([]),
}
