import React from 'react';
import { ArrowDown, ArrowUp, ChevronUp, ChevronDown } from 'lucide-react';

interface Movement {
  id: number;
  date: string;
  type: 'in' | 'out';
  itemId: number;
  itemName: string;
  quantity: number;
  reference: string;
  notes?: string;
}

interface StockMovementsProps {
  movements: Movement[];
  onSort: (key: keyof Movement) => void;
  sortKey: keyof Movement;
  sortDir: 'asc' | 'desc';
  theme: 'light' | 'dark';
}

export default function StockMovements({ 
  movements, 
  onSort, 
  sortKey, 
  sortDir,
  theme 
}: StockMovementsProps) {
  const SortIcon = ({ column }: { column: keyof Movement }) => (
    <span className="ml-1">
      {sortKey === column ? (sortDir === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />) : null}
    </span>
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('bg-BG');
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
        <thead className={theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}>
          <tr>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider cursor-pointer"
              onClick={() => onSort('date')}
            >
              <div className="flex items-center">
                Дата
                <SortIcon column="date" />
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider cursor-pointer"
              onClick={() => onSort('itemName')}
            >
              <div className="flex items-center">
                Артикул
                <SortIcon column="itemName" />
              </div>
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
              Тип
            </th>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider cursor-pointer"
              onClick={() => onSort('quantity')}
            >
              <div className="flex items-center">
                Количество
                <SortIcon column="quantity" />
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider cursor-pointer"
              onClick={() => onSort('reference')}
            >
              <div className="flex items-center">
                Референция
                <SortIcon column="reference" />
              </div>
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
              Забележки
            </th>
          </tr>
        </thead>
        <tbody className={`divide-y divide-gray-200 dark:divide-slate-700 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
          {movements.length > 0 ? (
            movements.map((movement) => (
              <tr key={movement.id} className={theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(movement.date)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm">{movement.itemName}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">ID: {movement.itemId}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {movement.type === 'in' ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      <ArrowUp className="h-3 w-3 mr-1" />
                      Входящ
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                      <ArrowDown className="h-3 w-3 mr-1" />
                      Изходящ
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {movement.quantity.toLocaleString('bg-BG')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {movement.reference}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                  {movement.notes}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                Няма налични движения
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
