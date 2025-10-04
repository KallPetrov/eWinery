export type Item = {
  id: number;
  sku: string;
  name: string;
  qty: number;
  unit: 'kg' | 'L' | 'pcs';
  location: string;
  batch?: string;
};

export type Movement = {
  id: number;
  date: string;
  type: 'in' | 'out';
  itemId: number;
  itemName: string;
  quantity: number;
  reference: string;
  notes?: string;
};

export type TabType = 'inventory' | 'movements' | 'reports';
