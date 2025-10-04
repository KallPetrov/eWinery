import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { useToast } from '../contexts/ToastContext'
import EquipmentDashboard from '../components/equipment/EquipmentDashboard'

type Asset = {
  id: number
  code: string
  name: string
  type: 'tractor' | 'tank' | 'pump' | 'press' | 'sensor' | 'other'
  location: string
  status: 'active' | 'maintenance' | 'retired'
}

type Ticket = {
  id: number
  assetId: number
  title: string
  priority: 'high' | 'medium' | 'low'
  status: 'open' | 'in_progress' | 'done'
  dueDate?: string
}

const initialAssets: Asset[] = [
  { id: 1, code: 'EQ-TR-01', name: 'Трактор 1', type: 'tractor', location: 'Гараж', status: 'active' },
  { id: 2, code: 'EQ-TK-10', name: 'Съд неръждаем 10kL', type: 'tank', location: 'Хале А', status: 'active' },
  { id: 3, code: 'EQ-SN-WS1', name: 'Сензор за влажност', type: 'sensor', location: 'Парцел А1', status: 'maintenance' },
]

const initialTickets: Ticket[] = [
  { id: 1, assetId: 3, title: 'Смяна на батерия', priority: 'low', status: 'open', dueDate: '2025-09-30' },
  { id: 2, assetId: 2, title: 'Проверка на клапани', priority: 'medium', status: 'in_progress', dueDate: '2025-10-05' },
]

export default function Equipment() {
  const { theme } = useTheme()
  const { show } = useToast()
  const [activeTab, setActiveTab] = useState<'dashboard' | 'assets' | 'tickets'>('dashboard')

  // Assets state
  const [assets, setAssets] = useState<Asset[]>(initialAssets)
  const [searchA, setSearchA] = useState('')
  const [showAssetModal, setShowAssetModal] = useState(false)
  const [editingAssetId, setEditingAssetId] = useState<number | null>(null)
  const [assetForm, setAssetForm] = useState<Omit<Asset,'id'>>({ code: '', name: '', type: 'other', location: '', status: 'active' })

  // Tickets state
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets)
  const [searchT, setSearchT] = useState('')
  const [showTicketModal, setShowTicketModal] = useState(false)
  const [editingTicketId, setEditingTicketId] = useState<number | null>(null)
  const [ticketForm, setTicketForm] = useState<Omit<Ticket,'id'>>({ assetId: initialAssets[0].id, title: '', priority: 'medium', status: 'open', dueDate: new Date().toISOString().slice(0,10) })

  // Assets handlers
  const openAddAsset = () => { setEditingAssetId(null); setAssetForm({ code: '', name: '', type: 'other', location: '', status: 'active' }); setShowAssetModal(true) }
  const openEditAsset = (a: Asset) => { setEditingAssetId(a.id); const { id, ...rest } = a; setAssetForm(rest); setShowAssetModal(true) }
  const deleteAsset = (id: number) => {
    setAssets(prev => prev.filter(x => x.id !== id))
    setTickets(prev => prev.filter(t => t.assetId !== id))
    show({ type: 'success', message: 'Оборудването е изтрито успешно.' })
  }
  const submitAsset: React.FormEventHandler = (e) => {
    e.preventDefault()
    if (!assetForm.code.trim() || !assetForm.name.trim()) { show({ type: 'error', message: 'Код и Име са задължителни.' }); return }
    if (editingAssetId === null) {
      const newId = Math.max(0, ...assets.map(a => a.id)) + 1
      setAssets(prev => [...prev, { id: newId, ...assetForm }])
      show({ type: 'success', message: 'Оборудването е добавено успешно.' })
    } else {
      setAssets(prev => prev.map(a => a.id === editingAssetId ? { id: editingAssetId, ...assetForm } : a))
      show({ type: 'success', message: 'Оборудването е обновено успешно.' })
    }
    setShowAssetModal(false)
  }

  const filteredAssets = assets.filter(a =>
    a.name.toLowerCase().includes(searchA.toLowerCase()) ||
    a.code.toLowerCase().includes(searchA.toLowerCase()) ||
    a.location.toLowerCase().includes(searchA.toLowerCase())
  )

  // Tickets handlers
  const openAddTicket = () => { setEditingTicketId(null); setTicketForm({ assetId: assets[0]?.id ?? 0, title: '', priority: 'medium', status: 'open', dueDate: new Date().toISOString().slice(0,10) }); setShowTicketModal(true) }
  const openEditTicket = (t: Ticket) => { setEditingTicketId(t.id); const { id, ...rest } = t; setTicketForm(rest); setShowTicketModal(true) }
  const deleteTicket = (id: number) => { setTickets(prev => prev.filter(x => x.id !== id)); show({ type: 'success', message: 'Задачата е изтрита успешно.' }) }
  const submitTicket: React.FormEventHandler = (e) => {
    e.preventDefault()
    if (!ticketForm.title.trim() || !ticketForm.assetId) { show({ type: 'error', message: 'Заглавие и оборудване са задължителни.' }); return }
    if (editingTicketId === null) {
      const newId = Math.max(0, ...tickets.map(t => t.id)) + 1
      setTickets(prev => [...prev, { id: newId, ...ticketForm }])
      show({ type: 'success', message: 'Задачата е добавена успешно.' })
    } else {
      setTickets(prev => prev.map(t => t.id === editingTicketId ? { id: editingTicketId, ...ticketForm } : t))
      show({ type: 'success', message: 'Задачата е обновена успешно.' })
    }
    setShowTicketModal(false)
  }

  const filteredTickets = tickets.filter(t =>
    t.title.toLowerCase().includes(searchT.toLowerCase())
  )

  const assetLabel = (aId: number) => assets.find(a => a.id === aId)?.name || `#${aId}`

  // Handle event click from dashboard
  const handleEventClick = (eventId: number) => {
    // Find the ticket and navigate to it
    const ticket = tickets.find(t => t.id === eventId);
    if (ticket) {
      setActiveTab('tickets');
      // You could also highlight the specific ticket here
      show({ message: `Прескочихте към задача: ${ticket.title}`, type: 'info' });
    }
  };

  // Handle date click from dashboard
  const handleDateClick = (date: Date) => {
    setActiveTab('tickets');
    // You could also filter tickets by the selected date
    show({ message: `Показване на задачи за ${date.toLocaleDateString('bg-BG')}`, type: 'info' });
  };

  return (
    <div className="space-y-8">
      <div className={`p-4 rounded-lg border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <div className="flex gap-2 overflow-x-auto">
          {['dashboard', 'assets', 'tickets'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t as any)}
              className={`flex-shrink-0 px-4 py-2 rounded text-sm font-medium ${
                activeTab === t
                  ? theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : theme === 'dark'
                    ? 'text-slate-300 hover:bg-slate-700'
                    : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t === 'dashboard' && 'Табло'}
              {t === 'assets' && 'Оборудване'}
              {t === 'tickets' && 'Задачи по поддръжка'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'dashboard' && (
        <EquipmentDashboard 
          assets={assets}
          tickets={tickets}
          theme={theme}
          onEventClick={handleEventClick}
          onDateClick={handleDateClick}
        />
      )}
      
      {activeTab === 'assets' && (
        <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
          <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Списък оборудване</h2>
              <div className="flex items-center gap-2">
                <input placeholder="Търсене по име, код или локация" value={searchA} onChange={e=>setSearchA(e.target.value)} className={`px-3 py-2 rounded border text-sm ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`} />
                <button onClick={openAddAsset} className={`${theme==='dark'?'bg-blue-600 hover:bg-blue-700 text-white':'bg-blue-500 hover:bg-blue-600 text-white'} px-3 py-2 rounded text-sm`}>Добави</button>
              </div>
            </div>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className={`${theme==='dark'?'text-slate-300':'text-gray-600'}`}>
                  <th className="text-left py-2 pr-4">Код</th>
                  <th className="text-left py-2 pr-4">Име</th>
                  <th className="text-left py-2 pr-4">Тип</th>
                  <th className="text-left py-2 pr-4">Локация</th>
                  <th className="text-left py-2 pr-4">Статус</th>
                  <th className="text-right py-2 pl-4">Действия</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map(a => (
                  <tr key={a.id} className={`${theme==='dark'?'border-t border-slate-700':'border-t border-gray-200'}`}>
                    <td className="py-2 pr-4">{a.code}</td>
                    <td className="py-2 pr-4">{a.name}</td>
                    <td className="py-2 pr-4">{a.type}</td>
                    <td className="py-2 pr-4">{a.location}</td>
                    <td className="py-2 pr-4">{a.status}</td>
                    <td className="py-2 pl-4 text-right">
                      <button onClick={()=>openEditAsset(a)} className={`${theme==='dark'?'bg-slate-700 hover:bg-slate-600':'bg-gray-100 hover:bg-gray-200'} px-2 py-1 rounded mr-2`}>Редакция</button>
                      <button onClick={()=>deleteAsset(a.id)} className={`${theme==='dark'?'bg-red-700 hover:bg-red-600 text-white':'bg-red-500 hover:bg-red-600 text-white'} px-2 py-1 rounded`}>Изтрий</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab==='tickets' && (
        <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
          <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Задачи по поддръжка</h2>
              <div className="flex items-center gap-2">
                <input placeholder="Търсене по заглавие" value={searchT} onChange={e=>setSearchT(e.target.value)} className={`px-3 py-2 rounded border text-sm ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`} />
                <button onClick={openAddTicket} className={`${theme==='dark'?'bg-emerald-600 hover:bg-emerald-700 text-white':'bg-emerald-500 hover:bg-emerald-600 text-white'} px-3 py-2 rounded text-sm`}>Нова задача</button>
              </div>
            </div>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className={`${theme==='dark'?'text-slate-300':'text-gray-600'}`}>
                  <th className="text-left py-2 pr-4">Оборудване</th>
                  <th className="text-left py-2 pr-4">Заглавие</th>
                  <th className="text-left py-2 pr-4">Приоритет</th>
                  <th className="text-left py-2 pr-4">Статус</th>
                  <th className="text-left py-2 pr-4">Срок</th>
                  <th className="text-right py-2 pl-4">Действия</th>
                </tr>
              </thead>
              <tbody>
                {filteredTickets.map(t => (
                  <tr key={t.id} className={`${theme==='dark'?'border-t border-slate-700':'border-t border-gray-200'}`}>
                    <td className="py-2 pr-4">{assetLabel(t.assetId)}</td>
                    <td className="py-2 pr-4">{t.title}</td>
                    <td className="py-2 pr-4">{t.priority}</td>
                    <td className="py-2 pr-4">
                      <select value={t.status} onChange={e=>setTickets(prev=> prev.map(x=> x.id===t.id?{...x, status: e.target.value as Ticket['status']}:x))} className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-1 rounded border`}>
                        <option value="open">Отворена</option>
                        <option value="in_progress">В процес</option>
                        <option value="done">Готова</option>
                      </select>
                    </td>
                    <td className="py-2 pr-4">{t.dueDate ? new Date(t.dueDate).toLocaleDateString('bg-BG') : '-'}</td>
                    <td className="py-2 pl-4 text-right">
                      <button onClick={()=>openEditTicket(t)} className={`${theme==='dark'?'bg-slate-700 hover:bg-slate-600':'bg-gray-100 hover:bg-gray-200'} px-2 py-1 rounded mr-2`}>Редакция</button>
                      <button onClick={()=>deleteTicket(t.id)} className={`${theme==='dark'?'bg-red-700 hover:bg-red-600 text-white':'bg-red-500 hover:bg-red-600 text-white'} px-2 py-1 rounded`}>Изтрий</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Asset Modal */}
      {showAssetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={()=>setShowAssetModal(false)} />
          <div className={`${theme==='dark'?'bg-slate-800 text-white':'bg-white text-gray-900'} relative z-10 w-full max-w-lg rounded-lg border ${theme==='dark'?'border-slate-700':'border-gray-200'} p-4`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold">{editingAssetId===null?'Добави оборудване':'Редакция на оборудване'}</h4>
              <button onClick={()=>setShowAssetModal(false)} className={`${theme==='dark'?'hover:bg-slate-700':'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <form onSubmit={submitAsset} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">Код</label>
                  <input value={assetForm.code} onChange={e=>setAssetForm({...assetForm, code: e.target.value})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`} required />
                </div>
                <div>
                  <label className="text-sm block mb-1">Име</label>
                  <input value={assetForm.name} onChange={e=>setAssetForm({...assetForm, name: e.target.value})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`} required />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-sm block mb-1">Тип</label>
                  <select value={assetForm.type} onChange={e=>setAssetForm({...assetForm, type: e.target.value as Asset['type']})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`}>
                    <option value="tractor">Трактор</option>
                    <option value="tank">Съд</option>
                    <option value="pump">Помпа</option>
                    <option value="press">Преса</option>
                    <option value="sensor">Сензор</option>
                    <option value="other">Друго</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm block mb-1">Локация</label>
                  <input value={assetForm.location} onChange={e=>setAssetForm({...assetForm, location: e.target.value})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`} />
                </div>
                <div>
                  <label className="text-sm block mb-1">Статус</label>
                  <select value={assetForm.status} onChange={e=>setAssetForm({...assetForm, status: e.target.value as Asset['status']})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`}>
                    <option value="active">Активно</option>
                    <option value="maintenance">В поддръжка</option>
                    <option value="retired">Изведено от употреба</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={()=>setShowAssetModal(false)} className={`${theme==='dark'?'bg-slate-700 hover:bg-slate-600':'bg-gray-100 hover:bg-gray-200'} px-4 py-2 rounded`}>Отказ</button>
                <button type="submit" className={`${theme==='dark'?'bg-blue-600 hover:bg-blue-700 text-white':'bg-blue-500 hover:bg-blue-600 text-white'} px-4 py-2 rounded`}>{editingAssetId===null?'Добави':'Запази'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ticket Modal */}
      {showTicketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={()=>setShowTicketModal(false)} />
          <div className={`${theme==='dark'?'bg-slate-800 text-white':'bg-white text-gray-900'} relative z-10 w-full max-w-lg rounded-lg border ${theme==='dark'?'border-slate-700':'border-gray-200'} p-4`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold">{editingTicketId===null?'Нова задача по поддръжка':'Редакция на задача'}</h4>
              <button onClick={()=>setShowTicketModal(false)} className={`${theme==='dark'?'hover:bg-slate-700':'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <form onSubmit={submitTicket} className="space-y-3">
              <div>
                <label className="text-sm block mb-1">Оборудване</label>
                <select value={ticketForm.assetId} onChange={e=>setTicketForm({...ticketForm, assetId: Number(e.target.value)})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`}>
                  {assets.map(a => (<option key={a.id} value={a.id}>{a.name}</option>))}
                </select>
              </div>
              <div>
                <label className="text-sm block mb-1">Заглавие</label>
                <input value={ticketForm.title} onChange={e=>setTicketForm({...ticketForm, title: e.target.value})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`} required />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-sm block mb-1">Приоритет</label>
                  <select value={ticketForm.priority} onChange={e=>setTicketForm({...ticketForm, priority: e.target.value as Ticket['priority']})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`}>
                    <option value="high">Висок</option>
                    <option value="medium">Среден</option>
                    <option value="low">Нисък</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm block mb-1">Статус</label>
                  <select value={ticketForm.status} onChange={e=>setTicketForm({...ticketForm, status: e.target.value as Ticket['status']})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`}>
                    <option value="open">Отворена</option>
                    <option value="in_progress">В процес</option>
                    <option value="done">Готова</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm block mb-1">Срок</label>
                  <input type="date" value={ticketForm.dueDate} onChange={e=>setTicketForm({...ticketForm, dueDate: e.target.value})} className={`w-full px-3 py-2 rounded border ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={()=>setShowTicketModal(false)} className={`${theme==='dark'?'bg-slate-700 hover:bg-slate-600':'bg-gray-100 hover:bg-gray-200'} px-4 py-2 rounded`}>Отказ</button>
                <button type="submit" className={`${theme==='dark'?'bg-emerald-600 hover:bg-emerald-700 text-white':'bg-emerald-500 hover:bg-emerald-600 text-white'} px-4 py-2 rounded`}>{editingTicketId===null?'Добави':'Запази'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
