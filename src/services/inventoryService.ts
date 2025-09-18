import { v4 as uuidv4 } from 'uuid';
import { 
  InventoryItem, 
  InventoryTransaction, 
  InventoryCategory, 
  InventoryLevel,
  InventoryAlert,
  InventoryItemType
} from '@/types/inventory';

// Mock database - in a real app, this would be an API call to your backend
let inventoryItems: InventoryItem[] = [];
let inventoryTransactions: InventoryTransaction[] = [];
let inventoryCategories: InventoryCategory[] = [
  { id: 'cat-1', name: 'Готови вина', itemType: 'wine' },
  { id: 'cat-2', name: 'Бутилки', itemType: 'bottle' },
  { id: 'cat-3', name: 'Капсули', itemType: 'cork' },
  { id: 'cat-4', name: 'Етикети', itemType: 'label' },
  { id: 'cat-5', name: 'Оборудване', itemType: 'equipment' },
  { id: 'cat-6', name: 'Други', itemType: 'other' },
];

// Helper function to find a category by ID
const findCategory = (id: string) => {
  return inventoryCategories.find(cat => cat.id === id);
};

// Helper function to find an item by ID
const findItem = (id: string) => {
  return inventoryItems.find(item => item.id === id);
};

export const inventoryService = {
  // Item operations
  async getItems(): Promise<InventoryItem[]> {
    return [...inventoryItems];
  },

  async getItem(id: string): Promise<InventoryItem | undefined> {
    return findItem(id);
  },

  async createItem(itemData: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<InventoryItem> {
    const now = new Date();
    const newItem: InventoryItem = {
      ...itemData,
      id: uuidv4(),
      createdAt: now,
      updatedAt: now,
    };
    
    inventoryItems.push(newItem);
    
    // Create initial inventory transaction
    await this.recordTransaction({
      itemId: newItem.id,
      type: 'in',
      quantity: itemData.quantity,
      date: now,
      reference: 'Първоначално наличност',
      notes: 'Създаване на артикул в системата',
    });
    
    return newItem;
  },

  async updateItem(id: string, updates: Partial<InventoryItem>): Promise<InventoryItem | undefined> {
    const itemIndex = inventoryItems.findIndex(item => item.id === id);
    
    if (itemIndex === -1) return undefined;
    
    const updatedItem = {
      ...inventoryItems[itemIndex],
      ...updates,
      updatedAt: new Date(),
    };
    
    inventoryItems[itemIndex] = updatedItem;
    return updatedItem;
  },

  async deleteItem(id: string): Promise<boolean> {
    const initialLength = inventoryItems.length;
    inventoryItems = inventoryItems.filter(item => item.id !== id);
    return inventoryItems.length < initialLength;
  },

  // Transaction operations
  async recordTransaction(transaction: Omit<InventoryTransaction, 'id'>): Promise<InventoryTransaction> {
    const newTransaction: InventoryTransaction = {
      ...transaction,
      id: uuidv4(),
    };
    
    inventoryTransactions.push(newTransaction);
    
    // Update item quantity
    const item = findItem(transaction.itemId);
    if (item) {
      let newQuantity = item.quantity;
      
      switch (transaction.type) {
        case 'in':
        case 'production':
          newQuantity += transaction.quantity;
          break;
        case 'out':
        case 'loss':
          newQuantity = Math.max(0, newQuantity - transaction.quantity);
          break;
        case 'adjustment':
          newQuantity = transaction.quantity; // Directly set to the new quantity
          break;
      }
      
      await this.updateItem(item.id, { quantity: newQuantity });
    }
    
    return newTransaction;
  },

  async getItemTransactions(itemId: string): Promise<InventoryTransaction[]> {
    return inventoryTransactions
      .filter(tx => tx.itemId === itemId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  // Category operations
  async getCategories(): Promise<InventoryCategory[]> {
    return [...inventoryCategories];
  },

  async createCategory(categoryData: Omit<InventoryCategory, 'id'>): Promise<InventoryCategory> {
    const newCategory: InventoryCategory = {
      ...categoryData,
      id: `cat-${uuidv4()}`,
    };
    
    inventoryCategories.push(newCategory);
    return newCategory;
  },

  // Alert operations
  async checkLowStock(): Promise<InventoryAlert[]> {
    const alerts: InventoryAlert[] = [];
    const now = new Date();
    
    for (const item of inventoryItems) {
      if (item.quantity <= item.minQuantity) {
        alerts.push({
          id: `alert-${uuidv4()}`,
          itemId: item.id,
          type: 'low_stock',
          message: `Ниско ниво на наличност за ${item.name}. Остават само ${item.quantity} ${item.unit}.`,
          priority: item.quantity === 0 ? 'high' : 'medium',
          isResolved: false,
          createdAt: now,
        });
      }
      
      // Check for items expiring soon (within 30 days)
      if (item.expiryDate) {
        const expiryDate = new Date(item.expiryDate);
        const daysToExpiry = Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysToExpiry > 0 && daysToExpiry <= 30) {
          alerts.push({
            id: `alert-${uuidv4()}`,
            itemId: item.id,
            type: 'expiring_soon',
            message: `${item.name} изтича след ${daysToExpiry} дни (${expiryDate.toLocaleDateString('bg-BG')})`,
            priority: daysToExpiry <= 7 ? 'high' : 'medium',
            isResolved: false,
            createdAt: now,
          });
        }
      }
    }
    
    return alerts;
  },

  // Reporting
  async getInventoryLevels(itemId: string, startDate: Date, endDate: Date): Promise<InventoryLevel[]> {
    // In a real app, this would query a time-series database
    const item = findItem(itemId);
    if (!item) return [];
    
    // Mock data for demonstration
    const levels: InventoryLevel[] = [];
    const currentDate = new Date(startDate);
    let currentQuantity = 0;
    
    // Sort transactions by date
    const transactions = [...inventoryTransactions]
      .filter(tx => tx.itemId === itemId && new Date(tx.date) >= startDate && new Date(tx.date) <= endDate)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    // Generate daily levels
    while (currentDate <= endDate) {
      // Apply transactions for this day
      const todaysTransactions = transactions.filter(tx => {
        const txDate = new Date(tx.date);
        return txDate.toDateString() === currentDate.toDateString();
      });
      
      for (const tx of todaysTransactions) {
        switch (tx.type) {
          case 'in':
          case 'production':
            currentQuantity += tx.quantity;
            break;
          case 'out':
          case 'loss':
            currentQuantity = Math.max(0, currentQuantity - tx.quantity);
            break;
          case 'adjustment':
            currentQuantity = tx.quantity;
            break;
        }
      }
      
      levels.push({
        date: new Date(currentDate),
        itemId,
        quantity: currentQuantity,
        value: currentQuantity * (item.purchasePrice || 0),
      });
      
      // Move to next day
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return levels;
  },

  // Initialize with sample data (for demo purposes)
  async initializeSampleData() {
    if (inventoryItems.length === 0) {
      await this.createItem({
        name: 'Каберне Совиньон 2022',
        type: 'wine',
        quantity: 120,
        unit: 'бр.',
        minQuantity: 50,
        variety: 'Каберне Совиньон',
        vintage: 2022,
        purchasePrice: 15,
        sellingPrice: 25,
        location: 'Склад 1, Рафт А1',
      });
      
      await this.createItem({
        name: 'Мерло 2021',
        type: 'wine',
        quantity: 85,
        unit: 'бр.',
        minQuantity: 40,
        variety: 'Мерло',
        vintage: 2021,
        purchasePrice: 12,
        sellingPrice: 20,
        location: 'Склад 1, Рафт А2',
      });
      
      await this.createItem({
        name: 'Бургаско червено вино',
        type: 'wottle',
        quantity: 500,
        unit: 'бр.',
        minQuantity: 100,
        variety: 'Бургаско червено',
        vintage: 2023,
        purchasePrice: 8,
        sellingPrice: 15,
        location: 'Склад 2, Рафт Б1',
      });
    }
  },
};

// Initialize with sample data
inventoryService.initializeSampleData();
