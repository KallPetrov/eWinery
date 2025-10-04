import { toastService } from './toastService';

export type Batch = {
  id: number;
  code: string;
  product: string;
  volumeL: number;
  stage: 'crush' | 'fermentation' | 'malolactic' | 'aging' | 'bottling' | 'completed';
  startDate: string;
  targetDate?: string;
};

type InventoryItem = {
  id: number;
  sku: string;
  name: string;
  qty: number;
  unit: 'kg' | 'L' | 'pcs';
  location: string;
  batch?: string;
};

class ProductionInventoryService {
  // Get raw materials needed for a production batch
  static getRequiredMaterials(batch: Batch): Record<string, number> {
    // This is a simplified example - adjust based on actual requirements
    const materials: Record<string, number> = {};
    
    // Example: 1.3 kg of grapes per liter of wine
    if (batch.stage === 'crush') {
      materials['grapes'] = Math.round(batch.volumeL * 1.3 * 100) / 100; // kg
    }
    
    // Add more materials based on production stage
    return materials;
  }

  // Check if required materials are available in inventory
  static checkInventoryAvailability(requiredMaterials: Record<string, number>, inventory: InventoryItem[]): boolean {
    for (const [material, requiredQty] of Object.entries(requiredMaterials)) {
      const item = inventory.find(i => i.name.toLowerCase().includes(material.toLowerCase()));
      if (!item || item.qty < requiredQty) {
        toastService.show({
          type: 'error',
          message: `Недостатъчни наличности: ${material} (изисква се: ${requiredQty}${this.getUnitForMaterial(material)}, налично: ${item?.qty || 0}${item?.unit || ''})`
        });
        return false;
      }
    }
    return true;
  }

  // Update inventory after production
  static updateInventoryForProduction(batch: Batch, inventory: InventoryItem[]): InventoryItem[] {
    const requiredMaterials = this.getRequiredMaterials(batch);
    
    if (!this.checkInventoryAvailability(requiredMaterials, inventory)) {
      throw new Error('Недостатъчни наличности за започване на производство');
    }

    // Deduct used materials
    const updatedInventory = [...inventory];
    for (const [material, usedQty] of Object.entries(requiredMaterials)) {
      const itemIndex = updatedInventory.findIndex(i => 
        i.name.toLowerCase().includes(material.toLowerCase())
      );
      
      if (itemIndex >= 0) {
        updatedInventory[itemIndex] = {
          ...updatedInventory[itemIndex],
          qty: parseFloat((updatedInventory[itemIndex].qty - usedQty).toFixed(2))
        };
      }
    }

    // Add finished product to inventory when bottling is complete
    if (batch.stage === 'bottling') {
      const bottlesQty = Math.floor(batch.volumeL / 0.75); // Assuming 0.75L bottles
      const newItem: InventoryItem = {
        id: Math.max(0, ...updatedInventory.map(i => i.id)) + 1,
        sku: `WINE-${batch.code}`,
        name: batch.product,
        qty: bottlesQty,
        unit: 'pcs',
        location: 'FG-01',
        batch: batch.code
      };
      updatedInventory.push(newItem);
    }

    return updatedInventory;
  }

  static getUnitForMaterial(material: string): string {
    const units: Record<string, string> = {
      'grapes': 'kg',
      'sugar': 'kg',
      'yeast': 'g',
      'bottle': 'pcs',
      'cork': 'pcs',
      'label': 'pcs'
    };

    for (const [key, unit] of Object.entries(units)) {
      if (material.toLowerCase().includes(key)) {
        return unit;
      }
    }
    
    return '';
  }
}

export default ProductionInventoryService;
