import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Plus, Package, ListChecks, AlertTriangle, BarChart2, Settings } from 'lucide-react';
import InventoryList from './InventoryList';
import InventoryAlerts from './InventoryAlerts';
import InventoryReports from './InventoryReports';
import InventorySettings from './InventorySettings';
import { InventoryItem, InventoryAlert } from '@/types/inventory';
import { inventoryService } from '@/services/inventoryService';

interface InventoryDashboardProps {
  onSelectItem?: (item: InventoryItem) => void;
  className?: string;
}

const InventoryDashboard: React.FC<InventoryDashboardProps> = ({ onSelectItem, className = '' }) => {
  const [activeTab, setActiveTab] = useState('items');
  const [alerts, setAlerts] = useState<InventoryAlert[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const alerts = await inventoryService.checkLowStock();
        setAlerts(alerts);
      } catch (error) {
        console.error('Грешка при зареждане на известията:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAlerts();
  }, []);

  const handleItemCreated = async () => {
    // Refresh alerts when a new item is created
    const updatedAlerts = await inventoryService.checkLowStock();
    setAlerts(updatedAlerts);
  };

  const handleResolveAlert = (alertId: string) => {
    setAlerts(prevAlerts => 
      prevAlerts.map(alert => 
        alert.id === alertId ? { ...alert, isResolved: true, resolvedAt: new Date() } : alert
      )
    );
  };

  const unreadAlertsCount = alerts.filter(alert => !alert.isResolved).length;

  return (
    <div className={`flex flex-col h-full ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Управление на наличности</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Нов артикул
        </Button>
      </div>

      <Tabs 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="flex-1 flex flex-col"
      >
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="items" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Артикули
          </TabsTrigger>
          <TabsTrigger 
            value="alerts" 
            className="flex items-center gap-2 relative"
          >
            <AlertTriangle className="h-4 w-4" />
            Известия
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center rounded-full bg-red-500 text-white text-xs">
                {unreadAlertsCount}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4" />
            Справки
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Настройки
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-auto pt-4">
          <TabsContent value="items" className="m-0 h-full">
            <InventoryList 
              onSelectItem={onSelectItem} 
              onItemCreated={handleItemCreated}
            />
          </TabsContent>
          
          <TabsContent value="alerts" className="m-0 h-full">
            <InventoryAlerts 
              alerts={alerts} 
              onResolveAlert={handleResolveAlert} 
              isLoading={isLoading} 
            />
          </TabsContent>
          
          <TabsContent value="reports" className="m-0 h-full">
            <InventoryReports />
          </TabsContent>
          
          <TabsContent value="settings" className="m-0 h-full">
            <InventorySettings />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default InventoryDashboard;
