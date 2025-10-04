import React, { useMemo, useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../contexts/ToastContext';
import ProductionInventoryService from '../services/productionInventoryService';
import BatchTrackingService, { BatchStatus, BatchTimelineEvent } from '../services/batchTrackingService';

type InventoryItem = {
  id: number;
  sku: string;
  name: string;
  qty: number;
  unit: 'kg' | 'L' | 'pcs';
  location: string;
  batch?: string;
};

type Batch = {
  id: number;
  code: string;
  product: string;
  volumeL: number;
  stage: 'crush' | 'fermentation' | 'malolactic' | 'aging' | 'bottling' | 'completed';
  startDate: string;
  targetDate?: string;
  status?: BatchStatus;
  estimatedCompletion?: string;
};

const initialBatches: Batch[] = [
  { id: 1, code: 'B-2024-001', product: 'Каберне Совиньон 2024', volumeL: 10000, stage: 'fermentation', startDate: '2024-09-01', targetDate: '2024-10-15' },
  { id: 2, code: 'B-2024-002', product: 'Мерло 2024', volumeL: 9500, stage: 'aging', startDate: '2024-05-15', targetDate: '2024-11-20' },
  { id: 3, code: 'B-2024-003', product: 'Шардоне 2024', volumeL: 7500, stage: 'bottling', startDate: '2024-08-10', targetDate: '2024-09-30' },
  { id: 4, code: 'B-2024-004', product: 'Мерло-Каберне 2024', volumeL: 12000, stage: 'completed', startDate: '2023-10-01', targetDate: '2024-06-15' },
  { id: 5, code: 'B-2024-005', product: 'Розе 2024', volumeL: 5000, stage: 'crush', startDate: '2024-09-10', targetDate: '2024-12-01' },
]

export default function Production() {
  const { theme } = useTheme()
  const { show } = useToast()
  const [batches, setBatches] = useState<Batch[]>(initialBatches);
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);
  const [batchTimeline, setBatchTimeline] = useState<BatchTimelineEvent[]>([]);
  const [showBatchDetails, setShowBatchDetails] = useState(false);
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [form, setForm] = useState<Omit<Batch,'id'>>({ code: '', product: '', volumeL: 0, stage: 'crush', startDate: new Date().toISOString().slice(0,10), targetDate: '' })
  const [sortKey, setSortKey] = useState<keyof Batch>('startDate')
  const [sortDir, setSortDir] = useState<'asc'|'desc'>('desc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const openAdd = () => { setEditingId(null); setForm({ code: '', product: '', volumeL: 0, stage: 'crush', startDate: new Date().toISOString().slice(0,10), targetDate: '' }); setShowModal(true) }
  const openEdit = (b: Batch) => { 
    setEditingId(b.id); 
    const { id, ...rest } = b; 
    setForm(rest); 
    
    // Show inventory status for this batch
    const requiredMaterials = ProductionInventoryService.getRequiredMaterials(b);
    if (Object.keys(requiredMaterials).length > 0) {
      let message = 'Необходими материали за тази партида:\n';
      Object.entries(requiredMaterials).forEach(([material, qty]) => {
        const item = inventory.find(i => i.name.toLowerCase().includes(material.toLowerCase()));
        const hasEnough = item && item.qty >= qty;
        message += `- ${material}: ${qty}${ProductionInventoryService.getUnitForMaterial(material)} ${hasEnough ? '✅' : '❌'}\n`;
      });
      show({ type: 'info', message, durationMs: 5000 });
    }
    
    setShowModal(true);
  }
  const onDelete = (id: number) => { setBatches(prev => prev.filter(x => x.id !== id)); show({ type: 'success', message: 'Партидата е изтрита успешно.' }) }
  // Load inventory data (in a real app, this would be an API call)
  useEffect(() => {
    // Mock inventory data - in a real app, fetch from API
    const mockInventory: InventoryItem[] = [
      { id: 1, sku: 'GRP-CAB', name: 'Грозде Каберне Совиньон', qty: 5000, unit: 'kg', location: 'RM-01' },
      { id: 2, sku: 'GRP-MERLOT', name: 'Грозде Мерло', qty: 3500, unit: 'kg', location: 'RM-01' },
      { id: 3, sku: 'YEAST-01', name: 'Квасец за вино', qty: 50, unit: 'kg', location: 'RM-02' },
      { id: 4, sku: 'BTL-750', name: 'Бутилки 0.75L', qty: 10000, unit: 'pcs', location: 'PACK-01' },
    ];
    setInventory(mockInventory);
  }, []);

  const onSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    if (!form.code.trim() || !form.product.trim()) {
      show({ type: 'error', message: 'Код и продукт са задължителни.' });
      return;
    }
    if (form.volumeL <= 0) {
      show({ type: 'error', message: 'Обемът трябва да е по-голям от 0.' });
      return;
    }

    try {
      if (editingId === null) {
        // Create new batch
        const newBatch = { 
          id: Math.max(0, ...batches.map(b => b.id)) + 1,
          ...form 
        };
        
        // If starting production, check and update inventory
        if (form.stage === 'crush') {
          try {
            const updatedInventory = ProductionInventoryService.updateInventoryForProduction(
              newBatch,
              inventory
            );
            setInventory(updatedInventory);
          } catch (error) {
            show({ type: 'error', message: error.message });
            return;
          }
        }
        
        setBatches(prev => [...prev, newBatch]);
        show({ type: 'success', message: 'Партидата е добавена успешно.' });
      } else {
        // Update existing batch
        const updatedBatch = { id: editingId, ...form };
        
        // If changing stage to bottling, update inventory
        const oldBatch = batches.find(b => b.id === editingId);
        if (oldBatch?.stage !== 'bottling' && form.stage === 'bottling') {
          try {
            const updatedInventory = ProductionInventoryService.updateInventoryForProduction(
              updatedBatch,
              inventory
            );
            setInventory(updatedInventory);
          } catch (error) {
            show({ type: 'error', message: error.message });
            return;
          }
        }
        
        setBatches(prev => prev.map(b => b.id === editingId ? updatedBatch : b));
        show({ type: 'success', message: 'Партидата е обновена успешно.' });
      }
      setShowModal(false);
    } catch (error) {
      show({ type: 'error', message: error.message });
    }
  };

  const updateStage = (id: number, stage: Batch['stage']) => setBatches(prev => prev.map(b => b.id === id ? { ...b, stage } : b))

  const filtered = useMemo(() => batches.filter(b =>
    b.code.toLowerCase().includes(search.toLowerCase()) ||
    b.product.toLowerCase().includes(search.toLowerCase())
  ), [batches, search])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a,b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (typeof av === 'number' && typeof bv === 'number') return sortDir==='asc'? av-bv : bv-av
      return sortDir==='asc' ? String(av ?? '').localeCompare(String(bv ?? '')) : String(bv ?? '').localeCompare(String(av ?? ''))
    })
    return arr
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const paginated = useMemo(() => sorted.slice((currentPage-1)*pageSize, currentPage*pageSize), [sorted, currentPage, pageSize])

  const stageLabel = (s: Batch['stage']) => ({
    crush: 'Смачкване', 
    fermentation: 'Ферментация', 
    malolactic: 'Малолактична', 
    aging: 'Отлежаване', 
    bottling: 'Бутилиране', 
    completed: 'Завършена'
  }[s]);
  
  const statusLabel = (s: BatchStatus) => ({
    on_track: 'В процес',
    at_risk: 'В риск',
    delayed: 'Закъснява',
    completed: 'Завършено'
  }[s]);
  
  const statusColor = (s: BatchStatus) => ({
    on_track: 'bg-blue-100 text-blue-800',
    at_risk: 'bg-yellow-100 text-yellow-800',
    delayed: 'bg-red-100 text-red-800',
    completed: 'bg-green-100 text-green-800'
  }[s]);

  // Calculate batch status and estimated completion on initial load and when batches change
  useEffect(() => {
    const updatedBatches = batches.map(batch => {
      // In a real app, we would fetch the timeline from an API
      const timeline = BatchTrackingService.generateBatchTimeline(batch, []);
      const status = BatchTrackingService.calculateBatchStatus(batch, timeline);
      const estimatedCompletion = BatchTrackingService.calculateEstimatedCompletion(batch);
      
      return {
        ...batch,
        status,
        estimatedCompletion: estimatedCompletion?.toISOString()
      };
    });
    
    setBatches(updatedBatches);
  }, []);

  const getInventoryRequirements = () => {
    if (form.volumeL <= 0) return [];
    
    const requirements: Array<{name: string, required: number, available: number, unit: string, hasEnough: boolean}> = [];
    const requiredMaterials = ProductionInventoryService.getRequiredMaterials({
      id: editingId || 0,
      ...form
    });
    
    Object.entries(requiredMaterials).forEach(([material, qty]) => {
      const item = inventory.find(i => i.name.toLowerCase().includes(material.toLowerCase()));
      requirements.push({
        name: material,
        required: qty,
        available: item?.qty || 0,
        unit: ProductionInventoryService.getUnitForMaterial(material),
        hasEnough: item ? item.qty >= qty : false
      });
    });
    
    return requirements;
  };

  const inventoryRequirements = getInventoryRequirements();
  const hasInsufficientInventory = inventoryRequirements.some(req => !req.hasEnough);
  
  const handleBatchSelect = (batch: Batch) => {
    setSelectedBatch(batch);
    // In a real app, we would fetch the timeline from an API
    const timeline = BatchTrackingService.generateBatchTimeline(batch, []);
    setBatchTimeline(timeline);
    setShowBatchDetails(true);
  };

  // Calculate batch statistics
  const batchStats = BatchTrackingService.getBatchStatistics(batches);
  
  return (
    <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Производствени партиди</h1>
          <div className="flex items-center gap-2">
            <input
              placeholder="Търсене по код или продукт"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`px-3 py-2 rounded border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
            />
            <button 
              onClick={openAdd} 
              className={`${theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white px-3 py-2 rounded text-sm`}
            >
              Нова партида
            </button>
          </div>
        </div>
        
        {/* Batch Statistics */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
            <div className="text-sm text-gray-500 dark:text-gray-400">Общ брой партиди</div>
            <div className="text-2xl font-bold">{batchStats.totalBatches}</div>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
            <div className="text-sm text-gray-500 dark:text-gray-400">Завършени</div>
            <div className="text-2xl font-bold text-green-600">{batchStats.byStatus.completed}</div>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
            <div className="text-sm text-gray-500 dark:text-gray-400">В процес</div>
            <div className="text-2xl font-bold text-blue-600">{batchStats.byStatus.on_track}</div>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
            <div className="text-sm text-gray-500 dark:text-gray-400">В риск/Закъсняващи</div>
            <div className="text-2xl font-bold text-yellow-600">
              {batchStats.byStatus.at_risk + batchStats.byStatus.delayed}
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 overflow-x-auto">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-3">
          <div className="flex items-center gap-2 text-sm">
            <label>Филтри:</label>
            <select
              className={`p-1 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
              onChange={(e) => {
                if (e.target.value === 'all') {
                  setBatches(initialBatches);
                } else {
                  setBatches(initialBatches.filter(b => b.stage === e.target.value));
                }
                setPage(1);
              }}
            >
              <option value="all">Всички етапи</option>
              <option value="crush">Смилане</option>
              <option value="fermentation">Ферментация</option>
              <option value="malolactic">Малолактична ферментация</option>
              <option value="aging">Отлежаване</option>
              <option value="bottling">Бутилиране</option>
              <option value="completed">Завършени</option>
            </select>
            
            <select
              className={`p-1 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
              onChange={(e) => {
                const status = e.target.value as BatchStatus | 'all';
                if (status === 'all') {
                  setBatches(initialBatches);
                } else {
                  setBatches(initialBatches.filter(b => b.status === status));
                }
                setPage(1);
              }}
            >
              <option value="all">Всички статуси</option>
              <option value="on_track">В процес</option>
              <option value="at_risk">В риск</option>
              <option value="delayed">Закъсняващи</option>
              <option value="completed">Завършени</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <label>Сортиране:</label>
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as keyof Batch)}
              className={`p-1 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
            >
              <option value="code">Код</option>
              <option value="product">Продукт</option>
              <option value="volumeL">Обем</option>
              <option value="startDate">Начална дата</option>
              <option value="targetDate">Крайна дата</option>
              <option value="stage">Етап</option>
            </select>
            <button
              onClick={() => setSortDir(prev => prev === 'asc' ? 'desc' : 'asc')}
              className="p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-700"
              aria-label="Промяна на посоката на сортиране"
            >
              {sortDir === 'asc' ? '↑' : '↓'}
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <label>Покажи по:</label>
            <select
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1) }}
              className={`p-1 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>
        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
          <table className="min-w-full divide-y divide-gray-300 dark:divide-slate-600">
            <thead className={theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}>
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Код</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Продукт</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Обем</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Етап</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Статус</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Начало</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Край</th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Действия</span>
                </th>
              </tr>
            </thead>
            <tbody className={`divide-y ${theme === 'dark' ? 'divide-slate-700' : 'divide-gray-200'} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
              {paginated.map((batch) => (
                <tr 
                  key={batch.id} 
                  className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} cursor-pointer`}
                  onClick={() => handleBatchSelect(batch)}
                >
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium sm:pl-6">
                    <div className="font-medium">{batch.code}</div>
                    <div className="text-xs text-gray-500">ID: {batch.id}</div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <div className="font-medium">{batch.product}</div>
                    {batch.estimatedCompletion && (
                      <div className="text-xs text-gray-500">
                        Очаквано завършване: {new Date(batch.estimatedCompletion).toLocaleDateString('bg-BG')}
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    {batch.volumeL.toLocaleString('bg-BG')} л
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      batch.stage === 'completed' ? 'bg-green-100 text-green-800' :
                      ['bottling', 'aging'].includes(batch.stage) ? 'bg-blue-100 text-blue-800' :
                      batch.stage === 'fermentation' ? 'bg-purple-100 text-purple-800' :
                      batch.stage === 'malolactic' ? 'bg-indigo-100 text-indigo-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {stageLabel(batch.stage)}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    {batch.status && (
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor(batch.status)}`}>
                        {statusLabel(batch.status)}
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <div>{new Date(batch.startDate).toLocaleDateString('bg-BG')}</div>
                    <div className="text-xs text-gray-500">
                      {Math.floor((new Date().getTime() - new Date(batch.startDate).getTime()) / (1000 * 60 * 60 * 24))} дни
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    {batch.targetDate ? (
                      <>
                        <div className={new Date(batch.targetDate) < new Date() && batch.stage !== 'completed' ? 'text-red-600' : ''}>
                          {new Date(batch.targetDate).toLocaleDateString('bg-BG')}
                        </div>
                        {batch.stage !== 'completed' && batch.targetDate && (
                          <div className="text-xs text-gray-500">
                            {Math.ceil((new Date(batch.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} дни остават
                          </div>
                        )}
                      </>
                    ) : '-'}
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium sm:pr-6">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openEdit(batch);
                        }}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Редактиране"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm('Сигурни ли сте, че искате да изтриете тази партида?')) {
                            onDelete(batch.id);
                          }
                        }}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                        title="Изтриване"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBatchSelect(batch);
                        }}
                        className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
                        title="Детайли"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between mt-3 text-sm gap-2">
          <div className="text-gray-500">
            Показване на <span className="font-medium">{Math.min(paginated.length, pageSize)}</span> от{' '}
            <span className="font-medium">{sorted.length}</span> резултата
          </div>
          <div className="flex items-center gap-2">
            <nav className="flex items-center gap-1" aria-label="Пагинация">
              <button
                onClick={() => setPage(1)}
                disabled={currentPage <= 1}
                className={`relative inline-flex items-center px-2 py-2 rounded-l-md border ${theme === 'dark' ? 'border-slate-700 bg-slate-800 text-gray-300 hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'} ${currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                aria-label="Първа страница"
              >
                <span className="sr-only">Първа</span>
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M8.71 5.23a.75.75 0 00-1.06.02l-4.5 4.25a.75.75 0 000 1.08l4.5 4.25a.75.75 0 101.04-1.08L4.832 10l3.938-3.71a.75.75 0 00-.02-1.06z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                className={`relative inline-flex items-center px-2 py-2 border ${theme === 'dark' ? 'border-slate-700 bg-slate-800 text-gray-300 hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'} ${currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                aria-label="Предишна страница"
              >
                <span className="sr-only">Предишна</span>
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                </svg>
              </button>
              
              {/* Page numbers */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                // Show pages around current page
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      pageNum === currentPage
                        ? 'z-10 bg-blue-50 border-blue-500 text-blue-600 dark:bg-blue-900 dark:border-blue-700 dark:text-blue-200'
                        : `${theme === 'dark' ? 'border-slate-700 bg-slate-800 text-gray-300 hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'}`
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                className={`relative inline-flex items-center px-2 py-2 border ${theme === 'dark' ? 'border-slate-700 bg-slate-800 text-gray-300 hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'} ${currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                aria-label="Следваща страница"
              >
                <span className="sr-only">Следваща</span>
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={() => setPage(totalPages)}
                disabled={currentPage >= totalPages}
                className={`relative inline-flex items-center px-2 py-2 rounded-r-md border ${theme === 'dark' ? 'border-slate-700 bg-slate-800 text-gray-300 hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'} ${currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                aria-label="Последна страница"
              >
                <span className="sr-only">Последна</span>
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M12.79 14.77a.75.75 0 01.02-1.06L16.832 10l-3.938-3.71a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                </svg>
              </button>
            </nav>
            
            <div className="hidden sm:block text-sm text-gray-500">
              Страница <span className="font-medium">{currentPage}</span> от <span className="font-medium">{totalPages}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Batch Details Modal */}
      {selectedBatch && showBatchDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold">{selectedBatch.code} - {selectedBatch.product}</h2>
                <div className="flex items-center mt-1 space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor(selectedBatch.status || 'on_track')}`}>
                    {statusLabel(selectedBatch.status || 'on_track')}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedBatch.stage === 'completed' ? 'bg-green-100 text-green-800' :
                    ['bottling', 'aging'].includes(selectedBatch.stage) ? 'bg-blue-100 text-blue-800' :
                    selectedBatch.stage === 'fermentation' ? 'bg-purple-100 text-purple-800' :
                    selectedBatch.stage === 'malolactic' ? 'bg-indigo-100 text-indigo-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {stageLabel(selectedBatch.stage)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowBatchDetails(false)}
                className={`p-1 rounded-full ${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Batch Information */}
              <div className="md:col-span-1">
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                  <h3 className="font-medium mb-3">Информация за партидата</h3>
                  <dl className="space-y-2">
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-500">Код:</dt>
                      <dd className="text-sm">{selectedBatch.code}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-500">Продукт:</dt>
                      <dd className="text-sm">{selectedBatch.product}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-500">Обем:</dt>
                      <dd className="text-sm">{selectedBatch.volumeL.toLocaleString('bg-BG')} л</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-500">Начална дата:</dt>
                      <dd className="text-sm">{new Date(selectedBatch.startDate).toLocaleDateString('bg-BG')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-500">Целева дата:</dt>
                      <dd className="text-sm">
                        {selectedBatch.targetDate ? new Date(selectedBatch.targetDate).toLocaleDateString('bg-BG') : 'Не е зададена'}
                      </dd>
                    </div>
                    {selectedBatch.estimatedCompletion && (
                      <div className="flex justify-between">
                        <dt className="text-sm text-gray-500">Очаквано завършване:</dt>
                        <dd className="text-sm">{new Date(selectedBatch.estimatedCompletion).toLocaleDateString('bg-BG')}</dd>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-500">Изминали дни:</dt>
                      <dd className="text-sm">
                        {Math.floor((new Date().getTime() - new Date(selectedBatch.startDate).getTime()) / (1000 * 60 * 60 * 24))} дни
                      </dd>
                    </div>
                    {selectedBatch.targetDate && selectedBatch.stage !== 'completed' && (
                      <div className="flex justify-between">
                        <dt className="text-sm text-gray-500">Оставащи дни до край:</dt>
                        <dd className="text-sm">
                          {Math.ceil((new Date(selectedBatch.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} дни
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
                
                {/* Batch Actions */}
                <div className="mt-4 space-y-2">
                  <button
                    onClick={() => {
                      openEdit(selectedBatch);
                      setShowBatchDetails(false);
                    }}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                    Редактирай партида
                  </button>
                  
                  {selectedBatch.stage !== 'completed' && (
                    <button
                      onClick={() => {
                        // In a real app, this would advance the batch to the next stage
                        const stages = ['crush', 'fermentation', 'malolactic', 'aging', 'bottling', 'completed'];
                        const currentStageIndex = stages.indexOf(selectedBatch.stage);
                        if (currentStageIndex < stages.length - 1) {
                          const nextStage = stages[currentStageIndex + 1];
                          const updatedBatches = batches.map(b => 
                            b.id === selectedBatch.id 
                              ? { ...b, stage: nextStage as any, status: nextStage === 'completed' ? 'completed' : b.status }
                              : b
                          );
                          setBatches(updatedBatches);
                          setSelectedBatch({ ...selectedBatch, stage: nextStage as any });
                          show({ type: 'success', message: `Партидата премина в етап: ${stageLabel(nextStage as any)}` });
                        }
                      }}
                      className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Премини към следващ етап
                    </button>
                  )}
                  
                  <button
                    onClick={() => {
                      if (window.confirm('Сигурни ли сте, че искате да изтриете тази партида?')) {
                        onDelete(selectedBatch.id);
                        setShowBatchDetails(false);
                      }
                    }}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Изтрий партида
                  </button>
                </div>
              </div>
              
              {/* Batch Timeline */}
              <div className="md:col-span-2">
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                  <h3 className="font-medium mb-3">Хронология на партидата</h3>
                  
                  {batchTimeline.length > 0 ? (
                    <div className="space-y-4">
                      {batchTimeline.map((event, index) => (
                        <div key={event.id} className="flex">
                          <div className="flex flex-col items-center mr-4">
                            <div className={`w-3 h-3 rounded-full ${
                              event.eventType === 'stage_change' ? 'bg-blue-500' :
                              event.eventType === 'quality_check' ? 'bg-green-500' :
                              'bg-gray-400'
                            }`}></div>
                            {index < batchTimeline.length - 1 && (
                              <div className={`w-0.5 h-full ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-300'}`}></div>
                            )}
                          </div>
                          <div className="pb-4">
                            <div className="text-sm font-medium">{event.title}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {new Date(event.timestamp).toLocaleString('bg-BG')}
                            </div>
                            <div className="mt-1 text-sm">{event.description}</div>
                            {event.eventType === 'quality_check' && event.metadata && (
                              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Извършил: {event.userId}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      Няма налични събития за тази партида.
                    </div>
                  )}
                </div>
                
                {/* Batch Notes */}
                <div className={`mt-4 p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                  <h3 className="font-medium mb-3">Бележки</h3>
                  <textarea
                    className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-800 border-slate-600' : 'bg-white border-gray-300'}`}
                    rows={4}
                    placeholder="Добавете бележки за тази партида..."
                    defaultValue=""
                  ></textarea>
                  <div className="mt-2 flex justify-end">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                      Запази бележка
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowBatchDetails(false)}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Затвори
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Add/Edit Batch Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto`}>
            <h2 className="text-lg font-semibold mb-4">{editingId === null ? 'Добавяне на нова партида' : 'Редактиране на партида'}</h2>
            
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Код на партида *</label>
                  <input
                    type="text"
                    value={form.code}
                    onChange={(e) => setForm({...form, code: e.target.value})}
                    className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                    placeholder="Напр. B-2024-001"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Продукт *</label>
                  <input
                    type="text"
                    value={form.product}
                    onChange={(e) => setForm({...form, product: e.target.value})}
                    className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                    placeholder="Напр. Каберне Совиньон 2024"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Обем (литри) *</label>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={form.volumeL}
                    onChange={(e) => setForm({...form, volumeL: parseFloat(e.target.value) || 0})}
                    className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Етап *</label>
                  <select
                    value={form.stage}
                    onChange={(e) => setForm({...form, stage: e.target.value as any})}
                    className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                    required
                  >
                    <option value="crush">Смилане</option>
                    <option value="fermentation">Ферментация</option>
                    <option value="malolactic">Малолактична ферментация</option>
                    <option value="aging">Отлежаване</option>
                    <option value="bottling">Бутилиране</option>
                    <option value="completed">Завършено</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Начална дата *</label>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => setForm({...form, startDate: e.target.value})}
                    className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Крайна дата (незадължително)</label>
                  <input
                    type="date"
                    value={form.targetDate || ''}
                    onChange={(e) => setForm({...form, targetDate: e.target.value || undefined})}
                    className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                  />
                </div>
              </div>

              {/* Inventory Requirements Section */}
              {inventoryRequirements.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium mb-2">Изисквания към наличностите:</h3>
                  <div className={`p-3 rounded ${hasInsufficientInventory ? 'bg-amber-100 dark:bg-amber-900' : 'bg-green-50 dark:bg-green-900'} border ${hasInsufficientInventory ? 'border-amber-200 dark:border-amber-800' : 'border-green-200 dark:border-green-800'}`}>
                    {inventoryRequirements.map((req, index) => (
                      <div key={index} className="flex justify-between items-center py-1 text-sm">
                        <span>{req.name}:</span>
                        <span className={`font-medium ${req.hasEnough ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'}`}>
                          {req.required} {req.unit} {req.hasEnough ? '✅' : '❌'}
                          {!req.hasEnough && ` (налично: ${req.available} ${req.unit})`}
                        </span>
                      </div>
                    ))}
                    {hasInsufficientInventory && (
                      <div className="text-amber-700 dark:text-amber-300 text-sm mt-2">
                        ⚠️ Нямате достатъчно наличности за тази операция.
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className={`px-4 py-2 rounded ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                >
                  Отказ
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 rounded ${hasInsufficientInventory ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
                  disabled={hasInsufficientInventory}
                  title={hasInsufficientInventory ? 'Нямате достатъчно наличности' : ''}
                >
                  {editingId === null ? 'Добави' : 'Запази'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
