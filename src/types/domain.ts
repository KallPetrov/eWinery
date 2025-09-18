// Central domain types used across the app
export type ID = number

// Vineyards
export interface Parcel {
  id: ID
  name: string
  variety: string
  areaHa: number
  ageYears: number
}

// Activities
export type ActivityStatus = 'completed' | 'in-progress' | 'pending' | 'scheduled' | 'overdue'
export type ActivityPriority = 'high' | 'medium' | 'low'
export interface Activity {
  id: ID
  title: string
  description: string
  status: ActivityStatus
  priority: ActivityPriority
  assignee: string
  parcel: string
  dueDate: string
  completedDate: string | null
  category: 'maintenance' | 'treatment' | 'analysis' | 'fertilization' | 'harvest' | string
  estimatedHours: number
  actualHours: number
  notes?: string
}

// Warehouses
export type Unit = 'kg' | 'L' | 'pcs'
export interface Item {
  id: ID
  sku: string
  name: string
  qty: number
  unit: Unit
  location: string
  batch?: string
}

// Production
export type BatchStage = 'crush' | 'fermentation' | 'malolactic' | 'aging' | 'bottling' | 'completed'
export interface Batch {
  id: ID
  code: string
  product: string
  volumeL: number
  stage: BatchStage
  startDate: string
  targetDate?: string
}

// Sales
export type OrderStatus = 'new' | 'processing' | 'shipped' | 'completed' | 'cancelled'
export interface Order {
  id: ID
  orderNo: string
  customer: string
  total: number
  status: OrderStatus
  date: string
}

// Admin
export type Role = 'admin' | 'manager' | 'operator' | 'viewer'
export interface User {
  id: ID
  name: string
  email: string
  role: Role
  active: boolean
}

// Equipment
export type AssetType = 'tractor' | 'tank' | 'pump' | 'press' | 'sensor' | 'other'
export type AssetStatus = 'active' | 'maintenance' | 'retired'
export interface Asset {
  id: ID
  code: string
  name: string
  type: AssetType
  location: string
  status: AssetStatus
}

export type TicketPriority = 'high' | 'medium' | 'low'
export type TicketStatus = 'open' | 'in_progress' | 'done'
export interface Ticket {
  id: ID
  assetId: ID
  title: string
  priority: TicketPriority
  status: TicketStatus
  dueDate?: string
}
