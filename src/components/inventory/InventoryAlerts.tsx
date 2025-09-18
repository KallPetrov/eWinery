import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Check, AlertCircle, BellOff, BellRing, Filter, X } from 'lucide-react';
import { InventoryAlert } from '@/types/inventory';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface InventoryAlertsProps {
  alerts: InventoryAlert[];
  onResolveAlert: (alertId: string) => void;
  isLoading: boolean;
  className?: string;
}

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'low_stock':
      return <AlertTriangle className="h-4 w-4" />;
    case 'expiring_soon':
      return <AlertCircle className="h-4 w-4" />;
    case 'excess_stock':
      return <BellRing className="h-4 w-4" />;
    default:
      return <AlertTriangle className="h-4 w-4" />;
  }
};

const getAlertVariant = (type: string) => {
  switch (type) {
    case 'low_stock':
      return 'destructive';
    case 'expiring_soon':
      return 'warning';
    case 'excess_stock':
      return 'default';
    default:
      return 'default';
  }
};

const getAlertTitle = (type: string) => {
  switch (type) {
    case 'low_stock':
      return 'Ниско наличност';
    case 'expiring_soon':
      return 'Изтичащ срок на годност';
    case 'excess_stock':
      return 'Голяма наличност';
    default:
      return 'Известие';
  }
};

const InventoryAlerts: React.FC<InventoryAlertsProps> = ({
  alerts,
  onResolveAlert,
  isLoading,
  className = '',
}) => {
  const [showResolved, setShowResolved] = React.useState(false);
  const [filter, setFilter] = React.useState<'all' | 'low_stock' | 'expiring_soon' | 'excess_stock'>('all');

  const filteredAlerts = React.useMemo(() => {
    return alerts
      .filter(alert => showResolved || !alert.isResolved)
      .filter(alert => filter === 'all' || alert.type === filter)
      .sort((a, b) => {
        // Sort by priority and date
        const priorityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };
        const priorityA = priorityOrder[a.priority] || 2;
        const priorityB = priorityOrder[b.priority] || 2;
        
        if (priorityA !== priorityB) {
          return priorityA - priorityB;
        }
        
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [alerts, showResolved, filter]);

  const unresolvedCount = alerts.filter(a => !a.isResolved).length;
  const lowStockCount = alerts.filter(a => a.type === 'low_stock' && !a.isResolved).length;
  const expiringSoonCount = alerts.filter(a => a.type === 'expiring_soon' && !a.isResolved).length;
  const excessStockCount = alerts.filter(a => a.type === 'excess_stock' && !a.isResolved).length;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (alerts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center p-8">
        <BellOff className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium">Няма активни известия</h3>
        <p className="text-sm text-muted-foreground">Всичко е под контрол. Ще ви уведомим, ако нещо изисква внимание.</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h3 className="text-lg font-medium">Известия за наличности</h3>
          <p className="text-sm text-muted-foreground">
            {unresolvedCount > 0 
              ? `Имате ${unresolvedCount} ${unresolvedCount === 1 ? 'неразгледано известие' : 'неразгледани известия'}`
              : 'Няма неразгледани известия'}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <div className="relative">
            <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 pl-8 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="all">Всички известия</option>
              <option value="low_stock">Ниски наличности ({lowStockCount})</option>
              <option value="expiring_soon">Изтичащ срок ({expiringSoonCount})</option>
              <option value="excess_stock">Големи наличности ({excessStockCount})</option>
            </select>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowResolved(!showResolved)}
            className="flex items-center gap-2"
          >
            {showResolved ? (
              <>
                <X className="h-4 w-4" />
                Скрий приключени
              </>
            ) : (
              <>
                <Check className="h-4 w-4" />
                Покажи приключени
              </>
            )}
          </Button>
        </div>
      </div>
      
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <Alert 
              key={alert.id} 
              variant={alert.isResolved ? 'default' : getAlertVariant(alert.type)}
              className={cn(
                'flex items-start justify-between gap-4 transition-all",',
                alert.isResolved && 'opacity-70 hover:opacity-100'
              )}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {getAlertIcon(alert.type)}
                </div>
                <div>
                  <AlertTitle className="flex items-center gap-2">
                    {getAlertTitle(alert.type)}
                    {alert.priority === 'high' && !alert.isResolved && (
                      <Badge variant="destructive" className="text-xs">ВИСОК ПРИОРИТЕТ</Badge>
                    )}
                    {alert.isResolved && (
                      <Badge variant="outline" className="text-xs">ПРИКЛЮЧЕНО</Badge>
                    )}
                  </AlertTitle>
                  <AlertDescription className="mt-1">
                    {alert.message}
                    <div className="mt-2 text-xs text-muted-foreground">
                      {new Date(alert.createdAt).toLocaleString('bg-BG', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                      {alert.resolvedAt && (
                        <span className="ml-2">
                          • Приключено на {new Date(alert.resolvedAt).toLocaleDateString('bg-BG')}
                        </span>
                      )}
                    </div>
                  </AlertDescription>
                </div>
              </div>
              
              {!alert.isResolved && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onResolveAlert(alert.id);
                  }}
                  className="ml-auto"
                >
                  <Check className="h-4 w-4 mr-1" />
                  Приключи
                </Button>
              )}
            </Alert>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center p-8 border rounded-lg">
            <BellOff className="h-10 w-10 text-muted-foreground mb-2" />
            <h3 className="text-lg font-medium">Няма намерени известия</h3>
            <p className="text-sm text-muted-foreground">
              {filter === 'all' 
                ? 'Няма известия, отговарящи на избраните филтри.'
                : `Няма ${filter === 'low_stock' ? 'известия за ниски наличности' : filter === 'expiring_soon' ? 'известия за изтичащи срокове' : 'известия за големи наличности'}.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryAlerts;
