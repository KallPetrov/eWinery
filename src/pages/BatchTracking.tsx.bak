import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../contexts/ToastContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Calendar, Filter, Search, Download, ChevronDown, ChevronUp } from 'lucide-react';
import BatchTrackingService, { BatchStatus, BatchTimelineEvent } from '../services/batchTrackingService';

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

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const stageLabels: Record<string, string> = {
  crush: 'Смилане',
  fermentation: 'Ферментация',
  malolactic: 'Малолактична',
  aging: 'Отлежаване',
  bottling: 'Бутилиране',
  completed: 'Завършена'
};

const statusLabels: Record<string, string> = {
  on_track: 'В процес',
  at_risk: 'В риск',
  delayed: 'Закъснява',
  completed: 'Завършена'
};

const statusColors: Record<string, string> = {
  on_track: '#3b82f6',
  at_risk: '#f59e0b',
  delayed: '#ef4444',
  completed: '#10b981'
};

export default function BatchTracking() {
  const { theme } = useTheme();
  const { show } = useToast();
  const [batches, setBatches] = useState<Batch[]>([]);
  const [filteredBatches, setFilteredBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    stage: 'all',
    status: 'all',
    search: '',
    dateRange: {
      start: '',
      end: ''
    }
  });
  const [showFilters, setShowFilters] = useState(false);

  // Load batches data
  useEffect(() => {
    // In a real app, this would be an API call
    const mockBatches: Batch[] = [
      { id: 1, code: 'B-2024-001', product: 'Каберне Совиньон 2024', volumeL: 10000, stage: 'fermentation', startDate: '2024-09-01', targetDate: '2024-11-15' },
      { id: 2, code: 'B-2024-002', product: 'Мерло 2024', volumeL: 9500, stage: 'aging', startDate: '2024-05-15', targetDate: '2024-12-20' },
      { id: 3, code: 'B-2024-003', product: 'Шардоне 2024', volumeL: 7500, stage: 'bottling', startDate: '2024-08-10', targetDate: '2024-09-30' },
      { id: 4, code: 'B-2024-004', product: 'Мерло-Каберне 2024', volumeL: 12000, stage: 'completed', startDate: '2023-10-01', targetDate: '2024-06-15' },
      { id: 5, code: 'B-2024-005', product: 'Розе 2024', volumeL: 5000, stage: 'crush', startDate: '2024-09-10', targetDate: '2024-12-01' },
    ];

    // Calculate status for each batch
    const batchesWithStatus = mockBatches.map(batch => {
      const timeline = BatchTrackingService.generateBatchTimeline(batch, []);
      const status = BatchTrackingService.calculateBatchStatus(batch, timeline);
      const estimatedCompletion = BatchTrackingService.calculateEstimatedCompletion(batch);
      
      return {
        ...batch,
        status,
        estimatedCompletion: estimatedCompletion?.toISOString()
      };
    });

    setBatches(batchesWithStatus);
    setFilteredBatches(batchesWithStatus);
    setLoading(false);
  }, []);

  // Apply filters
  useEffect(() => {
    let result = [...batches];

    if (filters.stage !== 'all') {
      result = result.filter(batch => batch.stage === filters.stage);
    }

    if (filters.status !== 'all') {
      result = result.filter(batch => batch.status === filters.status);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        batch =>
          batch.code.toLowerCase().includes(searchLower) ||
          batch.product.toLowerCase().includes(searchLower)
      );
    }

    if (filters.dateRange.start) {
      result = result.filter(
        batch => new Date(batch.startDate) >= new Date(filters.dateRange.start)
      );
    }

    if (filters.dateRange.end) {
      result = result.filter(
        batch => new Date(batch.startDate) <= new Date(filters.dateRange.end)
      );
    }

    setFilteredBatches(result);
  }, [filters, batches]);

  // Prepare data for charts
  const stageData = Object.entries(
    filteredBatches.reduce((acc, batch) => {
      acc[batch.stage] = (acc[batch.stage] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([stage, count]) => ({
    name: stageLabels[stage] || stage,
    value: count,
    color: COLORS[Object.keys(stageLabels).indexOf(stage) % COLORS.length]
  }));

  const statusData = Object.entries(
    filteredBatches.reduce((acc, batch) => {
      const status = batch.status || 'on_track';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([status, count]) => ({
    name: statusLabels[status] || status,
    value: count,
    color: statusColors[status] || '#888888'
  }));

  const volumeByProduct = filteredBatches
    .map(batch => ({
      name: batch.product,
      Обем: batch.volumeL,
      color: COLORS[filteredBatches.findIndex(b => b.id === batch.id) % COLORS.length]
    }))
    .sort((a, b) => b.Обем - a.Обем);

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleDateRangeChange = (key: 'start' | 'end', value: string) => {
    setFilters(prev => ({
      ...prev,
      dateRange: {
        ...prev.dateRange,
        [key]: value
      }
    }));
  };

  const handleExport = () => {
    // In a real app, this would generate and download a CSV or Excel file
    show({
      type: 'success',
      message: 'Експортиране на данните започна успешно!',
      duration: 3000
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold">Проследяване на партиди</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Преглед и анализ на производствените партиди
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'}`}
          >
            <Filter size={16} />
            {showFilters ? 'Скрий филтри' : 'Филтри'}
            {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <button
            onClick={handleExport}
            className={`flex items-center gap-2 px-4 py-2 rounded-md ${theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
          >
            <Download size={16} />
            Експорт
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className={`p-4 mb-6 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Търсене</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={16} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Код или продукт"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className={`pl-10 w-full rounded-md ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'} border p-2`}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Етап</label>
              <select
                value={filters.stage}
                onChange={(e) => handleFilterChange('stage', e.target.value)}
                className={`w-full rounded-md ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'} border p-2`}
              >
                <option value="all">Всички етапи</option>
                {Object.entries(stageLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Статус</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className={`w-full rounded-md ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'} border p-2`}
              >
                <option value="all">Всички статуси</option>
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Период</label>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar size={14} className="text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={filters.dateRange.start}
                    onChange={(e) => handleDateRangeChange('start', e.target.value)}
                    className={`pl-10 w-full rounded-md ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'} border p-2 text-sm`}
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar size={14} className="text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={filters.dateRange.end}
                    onChange={(e) => handleDateRangeChange('end', e.target.value)}
                    className={`pl-10 w-full rounded-md ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'} border p-2 text-sm`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Общ брой партиди</h3>
          <p className="text-2xl font-bold">{filteredBatches.length}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Общ обем</h3>
          <p className="text-2xl font-bold">
            {filteredBatches.reduce((sum, batch) => sum + batch.volumeL, 0).toLocaleString('bg-BG')} л
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Среден обем на партида</h3>
          <p className="text-2xl font-bold">
            {filteredBatches.length > 0
              ? (filteredBatches.reduce((sum, batch) => sum + batch.volumeL, 0) / filteredBatches.length).toFixed(0)
              : '0'}{' '}
            л
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Средно време за изпълнение</h3>
          <p className="text-2xl font-bold">
            {filteredBatches.length > 0
              ? Math.round(
                  filteredBatches
                    .filter(b => b.targetDate)
                    .reduce((sum, batch) => {
                      const start = new Date(batch.startDate);
                      const end = new Date(batch.targetDate || batch.startDate);
                      const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
                      return sum + days;
                    }, 0) / filteredBatches.filter(b => b.targetDate).length
                ) || 'N/A'}{' '}
            дни
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-medium mb-4">Разпределение по етап</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stageData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {stageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any, name: any, props: any) => [
                    `${name}: ${value} партиди`,
                    'Брой'
                  ]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-medium mb-4">Разпределение по статус</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value: any) => [`${value} партиди`, 'Брой']}
                  labelFormatter={(label) => `Статус: ${label}`}
                />
                <Bar dataKey="value" name="Брой партиди">
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'} mb-6`}>
        <h3 className="text-lg font-medium mb-4">Обем по продукт</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={volumeByProduct}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} />
              <Tooltip
                formatter={(value: any) => [`${value} литра`, 'Обем']}
                labelFormatter={(label) => `Продукт: ${label}`}
              />
              <Bar dataKey="Обем" name="Обем (л)">
                {volumeByProduct.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Batches Table */}
      <div className={`rounded-lg overflow-hidden border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
            <thead className={theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Код</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Продукт</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Обем</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Етап</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Статус</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Начало</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Край</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${theme === 'dark' ? 'divide-slate-700' : 'divide-gray-200'}`}>
              {filteredBatches.length > 0 ? (
                filteredBatches.map((batch) => (
                  <tr
                    key={batch.id}
                    className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} cursor-pointer`}
                    onClick={() => {
                      // In a real app, this would navigate to the batch details page
                      show({
                        type: 'info',
                        message: `Избрана партида: ${batch.code} - ${batch.product}`,
                        duration: 2000
                      });
                    }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{batch.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{batch.product}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{batch.volumeL.toLocaleString('bg-BG')} л</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          batch.stage === 'completed'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : batch.stage === 'bottling' || batch.stage === 'aging'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                            : batch.stage === 'fermentation'
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                            : batch.stage === 'malolactic'
                            ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        }`}
                      >
                        {stageLabels[batch.stage] || batch.stage}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          batch.status === 'completed'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : batch.status === 'on_track'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                            : batch.status === 'at_risk'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        }`}
                      >
                        {statusLabels[batch.status || 'on_track']}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {new Date(batch.startDate).toLocaleDateString('bg-BG')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {batch.targetDate ? new Date(batch.targetDate).toLocaleDateString('bg-BG') : '-'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500">
                    Няма намерени резултати с избраните филтри
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
