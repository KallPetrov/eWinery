import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface Item {
  id: number;
  sku: string;
  name: string;
  qty: number;
  unit: string;
  location: string;
  batch?: string;
}

interface InventoryListProps {
  items: Item[];
  onEdit: (item: Item) => void;
  onDelete: (id: number) => void;
  onSort: (key: keyof Item) => void;
  sortKey: keyof Item;
  sortDir: 'asc' | 'desc';
  theme: 'light' | 'dark';
}

export default function InventoryList({ 
  items, 
  onEdit, 
  onDelete, 
  onSort, 
  sortKey, 
  sortDir,
  theme 
}: InventoryListProps) {
  const SortIcon = ({ column }: { column: keyof Item }) => (
    <span className="ml-1">
      {sortKey === column ? (sortDir === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />) : null}
    </span>
  );

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
        <thead className={theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}>
          <tr>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider cursor-pointer"
              onClick={() => onSort('sku')}
            >
              <div className="flex items-center">
                SKU
                <SortIcon column="sku" />
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider cursor-pointer"
              onClick={() => onSort('name')}
            >
              <div className="flex items-center">
                Име
                <SortIcon column="name" />
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider cursor-pointer"
              onClick={() => onSort('qty')}
            >
              <div className="flex items-center">
                Количество
                <SortIcon column="qty" />
              </div>
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
              Мерна единица
            </th>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider cursor-pointer"
              onClick={() => onSort('location')}
            >
              <div className="flex items-center">
                Локация
                <SortIcon column="location" />
              </div>
            </th>
            <th scope="col" className="relative px-6 py-3">
              <span className="sr-only">Действия</span>
            </th>
          </tr>
        </thead>
        <tbody className={`divide-y divide-gray-200 dark:divide-slate-700 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
          {items.length > 0 ? (
            items.map((item) => (
              <tr key={item.id} className={theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="font-mono">{item.sku}</div>
                  {item.batch && (
                    <div className="text-xs text-gray-500 dark:text-gray-400">Партида: {item.batch}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm">{item.name}</div>
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                  item.qty < 10 ? 'text-red-500 font-bold' : ''
                }`}>
                  {item.qty.toLocaleString('bg-BG')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {item.unit}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {item.location}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => onEdit(item)}
                    className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mr-4"
                  >
                    Редактирай
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                  >
                    Изтрий
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                Няма налични артикули
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
