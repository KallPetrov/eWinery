import React, { useMemo, useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../contexts/ToastContext';
import { Plus, Download, Upload, Search, Filter } from 'lucide-react';
import InventoryList from '../components/warehouse/InventoryList';
import StockMovements from '../components/warehouse/StockMovements';
import WarehouseReports from '../components/warehouse/WarehouseReports';
import { ExportButton } from '../components/warehouse/ExportButton';
import { Item, Movement, TabType } from '../types/warehouse';

// Initial data
const initialItems: Item[] = [
  { id: 1, sku: 'FG-RED-750', name: 'Вино Червено 0.75L', qty: 1250, unit: 'pcs', location: 'A1', batch: 'B-2024-07' },
  { id: 2, sku: 'FG-WHT-750', name: 'Вино Бяло 0.75L', qty: 890, unit: 'pcs', location: 'A2', batch: 'B-2024-06' },
  { id: 3, sku: 'RM-SUGAR', name: 'Захар', qty: 320, unit: 'kg', location: 'RM-01' },
  { id: 4, sku: 'RM-CORK', name: 'Коркове', qty: 5000, unit: 'pcs', location: 'RM-02' },
  { id: 5, sku: 'RM-LABEL', name: 'Етикети', qty: 10000, unit: 'pcs', location: 'RM-02' },
  { id: 6, sku: 'FG-ROSE-750', name: 'Розе вино 0.75L', qty: 750, unit: 'pcs', location: 'A3', batch: 'B-2024-08' },
  { id: 7, sku: 'RM-BOTTLE', name: 'Бутилки 0.75L', qty: 2000, unit: 'pcs', location: 'RM-03' },
];

const initialMovements: Movement[] = [
  { id: 1, date: '2025-09-10', type: 'in', itemId: 1, itemName: 'Вино Червено 0.75L', quantity: 500, reference: 'Доставка #123', notes: 'Доставка от доставчик' },
  { id: 2, date: '2025-09-12', type: 'out', itemId: 1, itemName: 'Вино Червено 0.75L', quantity: 250, reference: 'Поръчка #456', notes: 'Изпратена поръчка' },
  { id: 3, date: '2025-09-15', type: 'in', itemId: 2, itemName: 'Вино Бяло 0.75L', quantity: 300, reference: 'Доставка #124', notes: 'Доставка от доставчик' },
  { id: 4, date: '2025-09-16', type: 'in', itemId: 3, itemName: 'Захар', quantity: 100, reference: 'Доставка #125', notes: 'Доставка от доставчик' },
  { id: 5, date: '2025-09-17', type: 'out', itemId: 4, itemName: 'Коркове', quantity: 1000, reference: 'Производство #001', notes: 'Използвани в производство' },
];

export default function Warehouses() {
  const { theme } = useTheme();
  const { show } = useToast();
  
  // State for items and movements
  const [items, setItems] = useState<Item[]>(() => {
    const saved = localStorage.getItem('warehouseItems');
    return saved ? JSON.parse(saved) : initialItems;
  });
  
  const [movements, setMovements] = useState<Movement[]>(() => {
    const saved = localStorage.getItem('warehouseMovements');
    return saved ? JSON.parse(saved) : initialMovements;
  });
  
  // UI state
  const [activeTab, setActiveTab] = useState<TabType>('inventory');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<Item,'id'>>({ 
    sku: '', 
    name: '', 
    qty: 0, 
    unit: 'pcs', 
    location: '', 
    batch: '' 
  });
  
  // Sorting and pagination
  const [sortKey, setSortKey] = useState<keyof Item>('sku');
  const [sortDir, setSortDir] = useState<'asc'|'desc'>('asc');
  const [movementSortKey, setMovementSortKey] = useState<keyof Movement>('date');
  const [movementSortDir, setMovementSortDir] = useState<'asc'|'desc'>('desc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Save to localStorage when items or movements change
  useEffect(() => {
    localStorage.setItem('warehouseItems', JSON.stringify(items));
  }, [items]);
  
  useEffect(() => {
    localStorage.setItem('warehouseMovements', JSON.stringify(movements));
  }, [movements]);

  // Item CRUD operations
  const openAdd = () => { 
    setEditingId(null); 
    setForm({ sku: '', name: '', qty: 0, unit: 'pcs', location: '', batch: '' }); 
    setShowModal(true);
  };
  
  const openEdit = (it: Item) => { 
    setEditingId(it.id); 
    const { id, ...rest } = it; 
    setForm(rest); 
    setShowModal(true);
  };
  
  const onDelete = (id: number) => { 
    setItems(prev => prev.filter(i => i.id !== id)); 
    show({ type: 'success', message: 'Артикулът е изтрит успешно.' });
  };
  const onSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    if (!form.sku.trim() || !form.name.trim()) { 
      show({ type: 'error', message: 'SKU и Име са задължителни.' }); 
      return; 
    }
    if (form.qty < 0) { 
      show({ type: 'error', message: 'Количество не може да е отрицателно.' }); 
      return; 
    }
    
    if (editingId === null) {
      // Add new item
      const newId = Math.max(0, ...items.map(i => i.id)) + 1;
      const newItem = { id: newId, ...form };
      
      setItems(prev => [...prev, newItem]);
      
      // Add movement record
      setMovements(prev => [...prev, {
        id: Math.max(0, ...prev.map(m => m.id)) + 1,
        date: new Date().toISOString().split('T')[0],
        type: 'in',
        itemId: newId,
        itemName: form.name,
        quantity: form.qty,
        reference: 'Ръчно добавяне',
        notes: 'Добавен чрез формата за добавяне'
      }]);
      
      show({ type: 'success', message: 'Артикулът е добавен успешно.' });
    } else {
      // Update existing item
      const oldItem = items.find(i => i.id === editingId);
      const quantityDiff = form.qty - (oldItem?.qty || 0);
      
      setItems(prev => prev.map(i => i.id === editingId ? { id: editingId, ...form } : i));
      
      // Add movement record if quantity changed
      if (quantityDiff !== 0) {
        setMovements(prev => [...prev, {
          id: Math.max(0, ...prev.map(m => m.id)) + 1,
          date: new Date().toISOString().split('T')[0],
          type: quantityDiff > 0 ? 'in' : 'out',
          itemId: editingId,
          itemName: form.name,
          quantity: Math.abs(quantityDiff),
          reference: 'Корекция на наличност',
          notes: `Промяна от ${oldItem?.qty} ${oldItem?.unit} на ${form.qty} ${form.unit}`
        }]);
      }
      
      show({ type: 'success', message: 'Артикулът е обновен успешно.' });
    }
    setShowModal(false);
  };

  // Filter and sort items
  const filteredItems = useMemo(() => {
    let result = [...items];
    
    // Apply search
    if (search) {
      const s = search.toLowerCase();
      result = result.filter(i => 
        i.sku.toLowerCase().includes(s) || 
        i.name.toLowerCase().includes(s) ||
        i.location.toLowerCase().includes(s) ||
        (i.batch && i.batch.toLowerCase().includes(s))
      );
    }
    
    // Apply sorting
    result.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    
    return result;
  }, [items, search, sortKey, sortDir]);
  
  // Sort movements
  const sortedMovements = useMemo(() => {
    return [...movements].sort((a, b) => {
      const aVal = a[movementSortKey];
      const bVal = b[movementSortKey];
      
      // Special handling for dates
      if (movementSortKey === 'date') {
        return movementSortDir === 'asc' 
          ? new Date(aVal as string).getTime() - new Date(bVal as string).getTime()
          : new Date(bVal as string).getTime() - new Date(aVal as string).getTime();
      }
      
      // Default comparison for other fields
      if (aVal < bVal) return movementSortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return movementSortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [movements, movementSortKey, movementSortDir]);
  
  // Handle sorting for items
  const handleSort = (key: keyof Item) => {
    if (sortKey === key) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };
  
  // Handle sorting for movements
  const handleMovementSort = (key: keyof Movement) => {
    if (movementSortKey === key) {
      setMovementSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setMovementSortKey(key);
      setMovementSortDir('asc');
    }
    setPage(1);
  };

  // Calculate total pages based on active tab
  const totalPages = React.useMemo(() => 
    Math.max(1, Math.ceil(
      (activeTab === 'inventory' ? filteredItems.length : sortedMovements.length) / pageSize
    )), 
    [activeTab, filteredItems.length, sortedMovements.length, pageSize]
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedItems = React.useMemo(() => 
    filteredItems.slice((currentPage-1)*pageSize, currentPage*pageSize), 
    [filteredItems, currentPage, pageSize]
  );
  
  const paginatedMovements = React.useMemo(() => 
    sortedMovements.slice((currentPage-1)*pageSize, currentPage*pageSize),
    [sortedMovements, currentPage, pageSize]
  );

  // Render pagination controls
  const renderPagination = (totalItems: number, isMovements = false) => {
    if (totalItems <= pageSize) return null;
    
    const startItem = (currentPage - 1) * pageSize + 1;
    const endItem = Math.min(currentPage * pageSize, totalItems);
    
    return (
      <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200 dark:border-slate-700">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Показване {startItem}-{endItem} от {totalItems}
        </div>
        <div className="flex items-center gap-2">
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className={`text-sm rounded-md ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'} border`}
          >
            <option value={5}>5 на страница</option>
            <option value={10}>10 на страница</option>
            <option value={25}>25 на страница</option>
            <option value={50}>50 на страница</option>
          </select>
          
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded-md ${currentPage === 1 
              ? 'text-gray-400 cursor-not-allowed' 
              : 'text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-slate-700'}`}
          >
            Предишна
          </button>
          
          <span className="px-3 py-1 text-sm">
            Страница {currentPage} от {totalPages}
          </span>
          
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages}
            className={`px-3 py-1 rounded-md ${currentPage >= totalPages 
              ? 'text-gray-400 cursor-not-allowed' 
              : 'text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-slate-700'}`}
          >
            Следваща
          </button>
        </div>
      </div>
    );
  };

  // Render tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'inventory':
        return (
          <div className="overflow-hidden">
            <InventoryList 
              items={paginatedItems} 
              onEdit={openEdit}
              onDelete={onDelete}
              onSort={handleSort}
              sortKey={sortKey}
              sortDir={sortDir}
              theme={theme}
            />
            {renderPagination(filteredItems.length)}
          </div>
        );
        
      case 'movements':
        return (
          <div className="overflow-hidden">
            <StockMovements 
              movements={paginatedMovements}
              onSort={handleMovementSort}
              sortKey={movementSortKey}
              sortDir={movementSortDir}
              theme={theme}
            />
            {renderPagination(sortedMovements.length, true)}
          </div>
        );
        
      case 'reports':
        return (
          <div className="overflow-hidden">
            <WarehouseReports 
              items={items}
              theme={theme}
            />
          </div>
        );
        
      default:
        return null;
    }
  };


  return (
    <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Управление на складове</h1>
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2">
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                </div>
                <input
                  type="text"
                  placeholder="Търсене по SKU, име или локация"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`block w-full rounded-md border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300'} pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500`}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={openAdd}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Добави артикул
                </button>
                
                <div className="relative flex items-center gap-2">
                  <ExportButton 
                    data={items} 
                    fileName="inventory_export" 
                    buttonText="Експорт инвентар"
                    disabled={items.length === 0}
                    className="bg-green-600 hover:bg-green-700"
                  />
                  <ExportButton 
                    data={movements} 
                    fileName="movements_export" 
                    buttonText="Експорт движения"
                    disabled={movements.length === 0}
                    className="bg-blue-600 hover:bg-blue-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-slate-700">
        <nav className="-mb-px flex space-x-8 px-4">
          <button
            onClick={() => { setActiveTab('inventory'); setPage(1); }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'inventory'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Инвентар
            <span className="ml-2 bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-gray-300 text-xs font-medium px-2 py-0.5 rounded-full">
              {items.length}
            </span>
          </button>
          
          <button
            onClick={() => { setActiveTab('movements'); setPage(1); }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'movements'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Движения
            <span className="ml-2 bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-gray-300 text-xs font-medium px-2 py-0.5 rounded-full">
              {movements.length}
            </span>
          </button>
          
          <button
            onClick={() => { setActiveTab('reports'); }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'reports'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Справки
          </button>
        </nav>
      </div>
      
      {/* Tab content */}
      <div className="p-4">
        {renderTabContent()}
      </div>

      {/* Modal for adding/editing items */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className={`${theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'} relative z-10 w-full max-w-lg rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'} p-4`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold">{editingId === null ? 'Добави артикул' : 'Редакция на артикул'}</h4>
              <button onClick={() => setShowModal(false)} className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <form onSubmit={onSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">SKU</label>
                  <input value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
                </div>
                <div>
                  <label className="text-sm block mb-1">Име</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-sm block mb-1">Количество</label>
                  <input type="number" min={0} step={1} value={form.qty} onChange={e => setForm({ ...form, qty: Number(e.target.value) })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
                <div>
                  <label className="text-sm block mb-1">Единица</label>
                  <select value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value as Item['unit'] })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}>
                    <option value="pcs">бр.</option>
                    <option value="kg">кг</option>
                    <option value="L">литр</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm block mb-1">Локация</label>
                  <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div>
                <label className="text-sm block mb-1">Партида (по желание)</label>
                <input value={form.batch} onChange={e => setForm({ ...form, batch: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-4 py-2 rounded`}>
                  Отказ
                </button>
                <button type="submit" className={`${theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'} px-4 py-2 rounded`}>
                  {editingId === null ? 'Добави' : 'Запази'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Warehouses;
