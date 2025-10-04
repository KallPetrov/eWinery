import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Item {
  id: number;
  name: string;
  qty: number;
  location: string;
}

interface WarehouseReportsProps {
  items: Item[];
  theme: 'light' | 'dark';
}

export default function WarehouseReports({ items, theme }: WarehouseReportsProps) {
  // Prepare data for quantity by location
  const locationData = React.useMemo(() => {
    const locationMap = new Map<string, number>();
    
    items.forEach(item => {
      const current = locationMap.get(item.location) || 0;
      locationMap.set(item.location, current + item.qty);
    });
    
    return Array.from(locationMap.entries()).map(([location, quantity]) => ({
      location,
      quantity
    }));
  }, [items]);

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Общ брой артикули</h3>
          <p className="mt-1 text-2xl font-semibold">{items.length}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Общо количество</h3>
          <p className="mt-1 text-2xl font-semibold">{totalItems.toLocaleString('bg-BG')}</p>
        </div>
      </div>

      {/* Quantity by Location Chart */}
      <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <h3 className="text-lg font-medium mb-4">Наличности по локация</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={locationData}>
              <XAxis 
                dataKey="location" 
                angle={-45} 
                textAnchor="end" 
                height={70}
                tick={{ fill: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}
              />
              <YAxis tick={{ fill: theme === 'dark' ? '#9CA3AF' : '#6B7280' }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                  borderColor: theme === 'dark' ? '#334155' : '#E5E7EB',
                  borderRadius: '0.5rem',
                }}
                formatter={(value: number) => [value, 'Количество']}
                labelFormatter={(label) => `Локация: ${label}`}
              />
              <Bar dataKey="quantity" name="Количество" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
