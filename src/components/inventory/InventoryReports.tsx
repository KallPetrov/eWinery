import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, Filter, Calendar, AlertTriangle } from 'lucide-react';
import { inventoryService } from '@/services/inventoryService';
import { InventoryItem, InventoryItemType } from '@/types/inventory';
import { format } from 'date-fns';
import { bg } from 'date-fns/locale';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DateRange } from 'react-day-picker';
import { addDays } from 'date-fns';
import { DateRangePicker } from '@/components/ui/date-range-picker';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const ITEM_TYPES: { value: InventoryItemType | 'all'; label: string }[] = [
  { value: 'all', label: 'Всички типове' },
  { value: 'wine', label: 'Вино' },
  { value: 'bottle', label: 'Бутилки' },
  { value: 'cork', label: 'Капсули' },
  { value: 'label', label: 'Етикети' },
  { value: 'equipment', label: 'Оборудване' },
  { value: 'other', label: 'Други' },
];

const InventoryReports: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<InventoryItemType | 'all'>('all');
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: addDays(new Date(), -30),
    to: new Date(),
  });

  // Load inventory data
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const data = await inventoryService.getItems();
        setItems(data);
      } catch (error) {
        console.error('Грешка при зареждане на данните за справките:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Filter items by selected type
  const filteredItems = React.useMemo(() => {
    if (selectedType === 'all') return items;
    return items.filter(item => item.type === selectedType);
  }, [items, selectedType]);

  // Prepare data for charts
  const inventoryByType = React.useMemo(() => {
    const typeMap = new Map<string, { name: string; value: number; count: number }>();
    
    filteredItems.forEach(item => {
      const typeName = ITEM_TYPES.find(t => t.value === item.type)?.label || item.type;
      const current = typeMap.get(typeName) || { name: typeName, value: 0, count: 0 };
      
      typeMap.set(typeName, {
        name: typeName,
        value: current.value + (item.quantity * (item.purchasePrice || 0)),
        count: current.count + 1,
      });
    });
    
    return Array.from(typeMap.values())
      .sort((a, b) => b.value - a.value);
  }, [filteredItems]);

  // Prepare data for low stock items
  const lowStockItems = React.useMemo(() => {
    return filteredItems
      .filter(item => item.quantity <= item.minQuantity)
      .sort((a, b) => (a.quantity / a.minQuantity) - (b.quantity / b.minQuantity))
      .slice(0, 10);
  }, [filteredItems]);

  // Prepare data for inventory value over time (simplified example)
  const inventoryValueOverTime = React.useMemo(() => {
    // In a real app, this would come from the API with actual historical data
    const months = 6;
    const now = new Date();
    
    return Array.from({ length: months }, (_, i) => {
      const date = new Date(now);
      date.setMonth(now.getMonth() - (months - i - 1));
      
      // Simplified calculation - in a real app, this would be based on actual historical data
      const baseValue = items.reduce((sum, item) => {
        return sum + (item.quantity * (item.purchasePrice || 0));
      }, 0);
      
      // Add some random variation for the demo
      const variation = 1 + (Math.random() * 0.2 - 0.1);
      const value = Math.round(baseValue * (0.8 + (i * 0.4 / months)) * variation);
      
      return {
        date: format(date, 'MMM yyyy', { locale: bg }),
        value,
      };
    });
  }, [items]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Анализи и справки</h2>
          <p className="text-muted-foreground">
            Анализ на наличностите и тяхната стойност
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={selectedType} onValueChange={(value) => setSelectedType(value as InventoryItemType | 'all')}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Филтрирай по тип" />
              </SelectTrigger>
              <SelectContent>
                {ITEM_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <DateRangePicker
            onUpdate={(range) => setDateRange(range.range)}
            initialDateFrom={dateRange?.from}
            initialDateTo={dateRange?.to}
            align="end"
            locale="bg"
            showCompare={false}
          />
          
          <Button variant="outline" size="sm" className="ml-auto">
            <Download className="mr-2 h-4 w-4" />
            Експорт
          </Button>
        </div>
      </div>
      
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Общ преглед</TabsTrigger>
          <TabsTrigger value="value">Стойност на наличностите</TabsTrigger>
          <TabsTrigger value="low-stock">Ниски наличности</TabsTrigger>
          <TabsTrigger value="categories">По категории</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Обща стойност</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {items.reduce((sum, item) => sum + (item.quantity * (item.purchasePrice || 0)), 0).toLocaleString('bg-BG', {
                    style: 'currency',
                    currency: 'BGN',
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </div>
                <p className="text-xs text-muted-foreground">
                  от {items.length} артикула
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Средна стойност на артикул</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {items.length > 0 
                    ? (items.reduce((sum, item) => sum + (item.quantity * (item.purchasePrice || 0)), 0) / items.length).toLocaleString('bg-BG', {
                        style: 'currency',
                        currency: 'BGN',
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                    : '0.00 лв.'}
                </div>
                <p className="text-xs text-muted-foreground">
                  средно на артикул
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Ниски наличности</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {items.filter(item => item.quantity <= item.minQuantity).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  {items.length > 0 
                    ? `${Math.round((items.filter(item => item.quantity <= item.minQuantity).length / items.length) * 100)}% от всички артикули`
                    : 'няма данни'}
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Брой категории</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {new Set(items.map(item => item.type)).size}
                </div>
                <p className="text-xs text-muted-foreground">
                  различни типа артикули
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Стойност на наличностите</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={inventoryValueOverTime}
                      margin={{
                        top: 5,
                        right: 10,
                        left: 0,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value: number) => [
                          value.toLocaleString('bg-BG', { style: 'currency', currency: 'BGN' }),
                          'Стойност'
                        ]}
                      />
                      <Bar dataKey="value" name="Стойност" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Разпределение по категории</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={inventoryByType}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {inventoryByType.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => [
                          value.toLocaleString('bg-BG', { style: 'currency', currency: 'BGN' }),
                          'Стойност'
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="value" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Стойност на наличностите във времето</CardTitle>
              <CardDescription>
                Проследяване на общата стойност на наличностите за избрания период
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={inventoryValueOverTime}
                    margin={{
                      top: 5,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: number) => [
                        value.toLocaleString('bg-BG', { style: 'currency', currency: 'BGN' }),
                        'Стойност'
                      ]}
                    />
                    <Legend />
                    <Bar dataKey="value" name="Обща стойност" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="low-stock" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Артикули с ниски наличности</CardTitle>
              <CardDescription>
                Артикули, които са под минималното ниво или ще го достигнат скоро
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] overflow-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Артикул</th>
                      <th className="text-right p-2">Наличност</th>
                      <th className="text-right p-2">Минимум</th>
                      <th className="text-right p-2">Разлика</th>
                      <th className="text-right p-2">Стойност</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockItems.length > 0 ? (
                      lowStockItems.map((item) => (
                        <tr key={item.id} className="border-b hover:bg-accent/50">
                          <td className="p-2">
                            <div className="font-medium">{item.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {ITEM_TYPES.find(t => t.value === item.type)?.label}
                            </div>
                          </td>
                          <td className="text-right p-2">
                            {item.quantity} {item.unit}
                          </td>
                          <td className="text-right p-2">
                            {item.minQuantity} {item.unit}
                          </td>
                          <td className="text-right p-2">
                            <span className={item.quantity < item.minQuantity ? 'text-red-600 font-medium' : ''}>
                              {item.quantity - item.minQuantity} {item.unit}
                            </span>
                          </td>
                          <td className="text-right p-2">
                            {((item.purchasePrice || 0) * item.quantity).toLocaleString('bg-BG', {
                              style: 'currency',
                              currency: 'BGN',
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="text-center p-4 text-muted-foreground">
                          Няма артикули с ниски наличности
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="categories" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Разпределение по категории</CardTitle>
                <CardDescription>
                  Стойност на наличностите по категории
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={inventoryByType}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {inventoryByType.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => [
                          value.toLocaleString('bg-BG', { style: 'currency', currency: 'BGN' }),
                          'Стойност'
                        ]}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Брой артикули по категории</CardTitle>
                <CardDescription>
                  Брой налични артикули по категории
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] overflow-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Категория</th>
                        <th className="text-right p-2">Брой артикули</th>
                        <th className="text-right p-2">Дял</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventoryByType.map((category, index) => (
                        <tr key={category.name} className="border-b">
                          <td className="p-2">
                            <div className="flex items-center">
                              <div 
                                className="w-3 h-3 rounded-full mr-2" 
                                style={{ backgroundColor: COLORS[index % COLORS.length] }}
                              />
                              {category.name}
                            </div>
                          </td>
                          <td className="text-right p-2">{category.count}</td>
                          <td className="text-right p-2">
                            {((category.count / filteredItems.length) * 100).toFixed(1)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InventoryReports;
