import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Plus, Filter, MoreHorizontal, ArrowUpDown } from 'lucide-react';
import { InventoryItem, InventoryItemType } from '@/types/inventory';
import { inventoryService } from '@/services/inventoryService';
import { cn } from '@/lib/utils';

interface InventoryListProps {
  onSelectItem?: (item: InventoryItem) => void;
  onItemCreated?: () => void;
  className?: string;
}

const ITEM_TYPES: { value: InventoryItemType; label: string }[] = [
  { value: 'wine', label: 'Вино' },
  { value: 'bottle', label: 'Бутилки' },
  { value: 'cork', label: 'Капсули' },
  { value: 'label', label: 'Етикети' },
  { value: 'equipment', label: 'Оборудване' },
  { value: 'other', label: 'Други' },
];

const InventoryList: React.FC<InventoryListProps> = ({ onSelectItem, onItemCreated, className = '' }) => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<InventoryItemType | 'all'>('all');
  const [sortConfig, setSortConfig] = useState<{ key: keyof InventoryItem; direction: 'asc' | 'desc' } | null>(null);
  const navigate = useNavigate();

  // Load items
  useEffect(() => {
    const loadItems = async () => {
      try {
        setIsLoading(true);
        const allItems = await inventoryService.getItems();
        setItems(allItems);
      } catch (error) {
        console.error('Грешка при зареждане на артикулите:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadItems();
  }, []);

  // Sort items
  const sortedItems = React.useMemo(() => {
    let sortableItems = [...items];
    
    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      sortableItems = sortableItems.filter(
        item => 
          item.name.toLowerCase().includes(term) ||
          item.variety?.toLowerCase().includes(term) ||
          item.location?.toLowerCase().includes(term)
      );
    }
    
    // Filter by type
    if (selectedType !== 'all') {
      sortableItems = sortableItems.filter(item => item.type === selectedType);
    }
    
    // Sort
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];
        
        // Handle undefined values
        if (aValue === undefined) return sortConfig.direction === 'asc' ? -1 : 1;
        if (bValue === undefined) return sortConfig.direction === 'asc' ? 1 : -1;
        
        // Compare values
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    
    return sortableItems;
  }, [items, searchTerm, selectedType, sortConfig]);

  const requestSort = (key: keyof InventoryItem) => {
    let direction: 'asc' | 'desc' = 'asc';
    
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key: keyof InventoryItem) => {
    if (!sortConfig || sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  const handleItemClick = (item: InventoryItem) => {
    if (onSelectItem) {
      onSelectItem(item);
    } else {
      navigate(`/inventory/${item.id}`);
    }
  };

  const getItemStatus = (quantity: number, minQuantity: number) => {
    if (quantity === 0) return 'out-of-stock';
    if (quantity <= minQuantity) return 'low-stock';
    return 'in-stock';
  };

  const getStatusBadge = (quantity: number, minQuantity: number) => {
    const status = getItemStatus(quantity, minQuantity);
    
    const statusConfig = {
      'in-stock': { text: 'В наличност', variant: 'default' },
      'low-stock': { text: 'Ниско количество', variant: 'warning' },
      'out-of-stock': { text: 'Няма наличност', variant: 'destructive' },
    }[status];
    
    return (
      <Badge variant={statusConfig.variant as any}>
        {statusConfig.text}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Търсене на артикули..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <Select value={selectedType} onValueChange={(value) => setSelectedType(value as InventoryItemType | 'all')}>
            <SelectTrigger className="w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Филтрирай по тип" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Всички типове</SelectItem>
              {ITEM_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button onClick={() => navigate('/inventory/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Добави артикул
          </Button>
        </div>
      </div>
      
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead 
                className="cursor-pointer hover:bg-accent"
                onClick={() => requestSort('name')}
              >
                <div className="flex items-center">
                  Име на артикул
                  <span className="ml-1">{getSortIndicator('name')}</span>
                </div>
              </TableHead>
              <TableHead 
                className="hidden md:table-cell cursor-pointer hover:bg-accent"
                onClick={() => requestSort('type')}
              >
                <div className="flex items-center">
                  Тип
                  <span className="ml-1">{getSortIndicator('type')}</span>
                </div>
              </TableHead>
              <TableHead 
                className="text-right cursor-pointer hover:bg-accent"
                onClick={() => requestSort('quantity')}
              >
                <div className="flex justify-end items-center">
                  Нак. количество
                  <span className="ml-1">{getSortIndicator('quantity')}</span>
                </div>
              </TableHead>
              <TableHead className="hidden md:table-cell">Статус</TableHead>
              <TableHead className="hidden lg:table-cell">Локация</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedItems.length > 0 ? (
              sortedItems.map((item) => (
                <TableRow 
                  key={item.id} 
                  className="cursor-pointer hover:bg-accent/50"
                  onClick={() => handleItemClick(item)}
                >
                  <TableCell className="font-medium">
                    <div>
                      <div>{item.name}</div>
                      {item.variety && (
                        <div className="text-sm text-muted-foreground">{item.variety}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {ITEM_TYPES.find(t => t.value === item.type)?.label || item.type}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="font-medium">
                      {item.quantity} {item.unit}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      мин. {item.minQuantity} {item.unit}
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {getStatusBadge(item.quantity, item.minQuantity)}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {item.location || '-'}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  Няма намерени артикули
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
        <div>Общо {sortedItems.length} артикула</div>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-1"></div>
            <span>В наличност</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-yellow-500 mr-1"></div>
            <span>Ниско количество</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 mr-1"></div>
            <span>Няма наличност</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryList;
