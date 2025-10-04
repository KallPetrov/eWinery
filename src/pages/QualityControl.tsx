import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../contexts/ToastContext';
import QualityControlService, { QualityParameter, QualityMeasurement } from '../services/qualityControlService';

type Batch = {
  id: number;
  code: string;
  product: string;
  stage: string;
};

// Mock data - in a real app, this would come from an API
const mockBatches: Batch[] = [
  { id: 1, code: 'B-2024-001', product: 'Каберне Совиньон 2024', stage: 'fermentation' },
  { id: 2, code: 'B-2024-002', product: 'Мерло 2024', stage: 'aging' },
  { id: 3, code: 'B-2024-003', product: 'Шардоне 2024', stage: 'bottling' },
];

const QualityControl: React.FC = () => {
  const { theme } = useTheme();
  const { show } = useToast();
  
  const [batches] = useState<Batch[]>(mockBatches);
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);
  const [measurements, setMeasurements] = useState<QualityMeasurement[]>([]);
  const [parameters, setParameters] = useState<QualityParameter[]>([]);
  const [newMeasurement, setNewMeasurement] = useState<Partial<QualityMeasurement>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Load parameters when batch is selected
  useEffect(() => {
    if (selectedBatch) {
      const relevantParams = QualityControlService.getParametersForStage(selectedBatch.stage);
      setParameters(relevantParams);
      
      // In a real app, fetch measurements for this batch from API
      const mockMeasurements: QualityMeasurement[] = [
        { id: 1, batchId: selectedBatch.id, parameterId: 1, value: 210, measuredAt: '2024-09-15T10:00:00', measuredBy: 'Иван Иванов' },
        { id: 2, batchId: selectedBatch.id, parameterId: 2, value: 5.8, measuredAt: '2024-09-15T10:05:00', measuredBy: 'Иван Иванов' },
        { id: 3, batchId: selectedBatch.id, parameterId: 3, value: 3.5, measuredAt: '2024-09-15T10:10:00', measuredBy: 'Иван Иванов' },
      ];
      setMeasurements(mockMeasurements);
    }
  }, [selectedBatch]);

  const handleBatchSelect = (batch: Batch) => {
    setSelectedBatch(batch);
    setNewMeasurement({ batchId: batch.id, measuredAt: new Date().toISOString().slice(0, 16) });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewMeasurement(prev => ({
      ...prev,
      [name]: name === 'parameterId' || name === 'value' ? parseFloat(value) : value
    }));
  };

  const handleSubmitMeasurement = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedBatch || !newMeasurement.parameterId || newMeasurement.value === undefined) {
      show({ type: 'error', message: 'Моля, попълнете всички задължителни полета' });
      return;
    }
    
    const parameter = parameters.find(p => p.id === newMeasurement.parameterId);
    if (!parameter) {
      show({ type: 'error', message: 'Невалиден параметър' });
      return;
    }
    
    if (!QualityControlService.validateMeasurement(parameter, newMeasurement.value)) {
      show({ type: 'warning', message: `Стойността е извън препоръчания диапазон (${parameter.minValue}-${parameter.maxValue}${parameter.unit})` });
    }
    
    // In a real app, this would be an API call
    const newMeasurementFull: QualityMeasurement = {
      id: Math.max(0, ...measurements.map(m => m.id)) + 1,
      batchId: selectedBatch.id,
      parameterId: newMeasurement.parameterId,
      value: newMeasurement.value!,
      measuredAt: newMeasurement.measuredAt || new Date().toISOString(),
      measuredBy: 'Текущ потребител', // In a real app, get from auth context
      notes: newMeasurement.notes,
    };
    
    setMeasurements(prev => [...prev, newMeasurementFull]);
    setShowAddModal(false);
    show({ type: 'success', message: 'Измерването е записано успешно' });
  };

  const getQualityStatusColor = (parameter: QualityParameter, value: number) => {
    const status = QualityControlService.getQualityStatus(parameter, value);
    switch (status) {
      case 'optimal':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'warning':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'critical':
        return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
      default:
        return 'bg-gray-100 dark:bg-gray-700';
    }
  };

  const filteredBatches = batches.filter(batch => 
    batch.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    batch.product.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const qualityScore = selectedBatch 
    ? QualityControlService.calculateQualityScore(
        measurements.filter(m => m.batchId === selectedBatch.id),
        parameters
      )
    : 0;

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg shadow`}>
      <h1 className="text-2xl font-bold mb-6">Контрол на качеството</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Batch List */}
        <div className="lg:col-span-1">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Производствени партиди</h2>
            <input
              type="text"
              placeholder="Търсене..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`px-3 py-1 rounded border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
            />
          </div>
          
          <div className="space-y-2 max-h-[calc(100vh-250px)] overflow-y-auto">
            {filteredBatches.map(batch => (
              <div 
                key={batch.id}
                onClick={() => handleBatchSelect(batch)}
                className={`p-3 rounded cursor-pointer transition-colors ${
                  selectedBatch?.id === batch.id 
                    ? 'bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-700' 
                    : `${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`
                }`}
              >
                <div className="font-medium">{batch.code}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{batch.product}</div>
                <div className="text-xs text-gray-400 dark:text-gray-500">
                  {{
                    'crush': 'Смилане',
                    'fermentation': 'Ферментация',
                    'malolactic': 'Малолактична ферментация',
                    'aging': 'Отлежаване',
                    'bottling': 'Бутилиране',
                    'completed': 'Завършено'
                  }[batch.stage] || batch.stage}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Quality Control Panel */}
        <div className="lg:col-span-3">
          {selectedBatch ? (
            <div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-lg font-semibold">
                    {selectedBatch.code} - {selectedBatch.product}
                  </h2>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Етап: {
                      {
                        'crush': 'Смилане',
                        'fermentation': 'Ферментация',
                        'malolactic': 'Малолактична ферментация',
                        'aging': 'Отлежаване',
                        'bottling': 'Бутилиране',
                        'completed': 'Завършено'
                      }[selectedBatch.stage] || selectedBatch.stage
                    }
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-sm text-gray-500 dark:text-gray-400">Индекс на качество</div>
                    <div className="text-2xl font-bold">{qualityScore}%</div>
                  </div>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
                  >
                    Ново измерване
                  </button>
                </div>
              </div>
              
              {/* Quality Parameters Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className={theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}>
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Параметър</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Стойност</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Минимум</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Целева</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Максимум</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Дата</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Извършил</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${theme === 'dark' ? 'divide-slate-700' : 'divide-gray-200'} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
                    {parameters.map(param => {
                      const measurement = measurements
                        .filter(m => m.parameterId === param.id)
                        .sort((a, b) => new Date(b.measuredAt).getTime() - new Date(a.measuredAt).getTime())[0];
                      
                      if (!measurement) return null;
                      
                      const status = QualityControlService.getQualityStatus(param, measurement.value);
                      
                      return (
                        <tr key={`${param.id}-${measurement.id}`}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium">{param.name}</div>
                            <div className="text-sm text-gray-500">{param.unit}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityStatusColor(param, measurement.value)}`}>
                              {measurement.value} {param.unit}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {param.minValue} {param.unit}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {param.targetValue} {param.unit}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {param.maxValue} {param.unit}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {new Date(measurement.measuredAt).toLocaleString('bg-BG')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {measurement.measuredBy}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              
              {/* Measurement History */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">История на измерванията</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className={theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}>
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Дата</th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Параметър</th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Стойност</th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Извършил</th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Бележки</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${theme === 'dark' ? 'divide-slate-700' : 'divide-gray-200'} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
                      {measurements
                        .sort((a, b) => new Date(b.measuredAt).getTime() - new Date(a.measuredAt).getTime())
                        .map(measurement => {
                          const param = parameters.find(p => p.id === measurement.parameterId);
                          if (!param) return null;
                          
                          return (
                            <tr key={measurement.id}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm">
                                {new Date(measurement.measuredAt).toLocaleString('bg-BG')}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="font-medium">{param.name}</div>
                                <div className="text-sm text-gray-500">{param.unit}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityStatusColor(param, measurement.value)}`}>
                                  {measurement.value} {param.unit}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm">
                                {measurement.measuredBy}
                              </td>
                              <td className="px-6 py-4 text-sm">
                                {measurement.notes || '-'}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 rounded-lg border-2 border-dashed border-gray-300 dark:border-slate-600">
              <div className="text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="mt-2 text-sm font-medium">Няма избрана партида</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Изберете партида от списъка, за да видите данните за качеството.</p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Add Measurement Modal */}
      {showAddModal && selectedBatch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg p-6 w-full max-w-md`}>
            <h2 className="text-lg font-semibold mb-4">Ново измерване</h2>
            
            <form onSubmit={handleSubmitMeasurement} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Партида</label>
                <div className="p-2 bg-gray-100 dark:bg-slate-700 rounded">
                  {selectedBatch.code} - {selectedBatch.product}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Параметър *</label>
                <select
                  name="parameterId"
                  value={newMeasurement.parameterId || ''}
                  onChange={handleInputChange}
                  className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                  required
                >
                  <option value="">Изберете параметър</option>
                  {parameters.map(param => (
                    <option key={param.id} value={param.id}>
                      {param.name} ({param.unit}) - {param.minValue} до {param.maxValue} {param.unit}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Стойност *</label>
                <input
                  type="number"
                  name="value"
                  step="0.01"
                  value={newMeasurement.value || ''}
                  onChange={handleInputChange}
                  className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Дата и час</label>
                <input
                  type="datetime-local"
                  name="measuredAt"
                  value={newMeasurement.measuredAt || ''}
                  onChange={handleInputChange}
                  className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Бележки</label>
                <textarea
                  name="notes"
                  value={newMeasurement.notes || ''}
                  onChange={handleInputChange}
                  rows={3}
                  className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
                />
              </div>
              
              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className={`px-4 py-2 rounded ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                >
                  Отказ
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
                >
                  Запази
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default QualityControl;
