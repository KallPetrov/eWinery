// Types for inventory items
export type InventoryItemType = 'wine' | 'bottle' | 'cork' | 'label' | 'equipment' | 'other';

export interface InventoryItem {
  id: string;
  name: string;
  type: InventoryItemType;
  quantity: number;
  unit: string; // e.g., 'bottles', 'kg', 'liters', 'units'
  minQuantity: number; // Minimum required quantity before restock alert
  location?: string; // Storage location
  vintage?: number; // For wine items
  variety?: string; // For wine items
  purchaseDate?: Date;
  expiryDate?: Date;
  supplier?: string;
  purchasePrice?: number;
  sellingPrice?: number;
  notes?: string;
  barcode?: string;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InventoryTransaction {
  id: string;
  itemId: string;
  type: 'in' | 'out' | 'adjustment' | 'loss' | 'production';
  quantity: number;
  date: Date;
  reference?: string; // Reference number or description
  notes?: string;
  userId?: string; // Who performed the transaction
  relatedOrderId?: string; // Link to sales/purchase order if applicable
}

export interface InventoryCategory {
  id: string;
  name: string;
  description?: string;
  itemType: InventoryItemType;
  parentCategoryId?: string; // For sub-categories
}

// For reporting and analytics
export interface InventoryLevel {
  date: Date;
  itemId: string;
  quantity: number;
  value: number; // Total value at cost
}

// For low stock alerts
export interface InventoryAlert {
  id: string;
  itemId: string;
  type: 'low_stock' | 'expiring_soon' | 'excess_stock';
  message: string;
  priority: 'low' | 'medium' | 'high';
  isResolved: boolean;
  createdAt: Date;
  resolvedAt?: Date;
  resolvedBy?: string;
}
