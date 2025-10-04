import React, { useMemo, useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { useToast } from '../contexts/ToastContext'

type Order = {
  id: number
  orderNo: string
  customer: string
  total: number
  status: 'new' | 'processing' | 'shipped' | 'completed' | 'cancelled'
  date: string
}

const initialOrders: Order[] = [
  { id: 1, orderNo: 'SO-1001', customer: 'Винарна Алфа', total: 1520.50, status: 'new', date: '2025-09-01' },
  { id: 2, orderNo: 'SO-1002', customer: 'Ресторант Бета', total: 890.00, status: 'processing', date: '2025-09-10' },
  { id: 3, orderNo: 'SO-1003', customer: 'Маркет Гама', total: 2300.00, status: 'completed', date: '2025-09-12' },
]

export default function Sales() {
  const { theme } = useTheme()
  const { show } = useToast()
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState<Omit<Order,'id'>>({ orderNo: '', customer: '', total: 0, status: 'new', date: new Date().toISOString().slice(0,10) })
  const [sortKey, setSortKey] = useState<keyof Order>('date')
  const [sortDir, setSortDir] = useState<'asc'|'desc'>('desc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const openAdd = () => { setEditingId(null); setForm({ orderNo: '', customer: '', total: 0, status: 'new', date: new Date().toISOString().slice(0,10) }); setShowModal(true) }
  const openEdit = (o: Order) => { setEditingId(o.id); const { id, ...rest } = o; setForm(rest); setShowModal(true) }
  const onDelete = (id: number) => {
    setOrders(prev => prev.filter(x => x.id !== id))
    show({ type: 'success', message: 'Поръчката е изтрита успешно.' })
  }
  const onSubmit: React.FormEventHandler = (e) => {
    e.preventDefault()
    if (!form.orderNo.trim() || !form.customer.trim()) {
      show({ type: 'error', message: 'Моля, попълнете номер и клиент.' })
      return
    }
    if (form.total < 0) {
      show({ type: 'error', message: 'Сумата не може да е отрицателна.' })
      return
    }
    if (editingId === null) {
      const newId = Math.max(0, ...orders.map(o => o.id)) + 1
      setOrders(prev => [...prev, { id: newId, ...form }])
      show({ type: 'success', message: 'Поръчката е добавена успешно.' })
    } else {
      setOrders(prev => prev.map(o => o.id === editingId ? { id: editingId, ...form } : o))
      show({ type: 'success', message: 'Поръчката е обновена успешно.' })
    }
    setShowModal(false)
  }

  const updateStatus = (id: number, status: Order['status']) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))

  const filtered = useMemo(() => orders.filter(o =>
    o.orderNo.toLowerCase().includes(search.toLowerCase()) ||
    o.customer.toLowerCase().includes(search.toLowerCase())
  ), [orders, search])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a,b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (typeof av === 'number' && typeof bv === 'number') return sortDir==='asc'? av-bv : bv-av
      return sortDir==='asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
    return arr
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const paginated = useMemo(() => sorted.slice((currentPage-1)*pageSize, currentPage*pageSize), [sorted, currentPage, pageSize])

  const statusLabel = (s: Order['status']) => ({
    new: 'Нова', processing: 'В обработка', shipped: 'Изпратена', completed: 'Завършена', cancelled: 'Отменена'
  }[s])

  return (
    <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Поръчки</h1>
          <div className="flex items-center gap-2">
            <input
              placeholder="Търсене по № или клиент"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`px-3 py-2 rounded border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
            />
            <button onClick={openAdd} className={`${theme === 'dark' ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-emerald-500 hover:bg-emerald-600 text-white'} px-3 py-2 rounded text-sm`}>
              Нова поръчка
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 overflow-x-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-sm">
            <label>Сортиране:</label>
            <select value={sortKey} onChange={e=>{setSortKey(e.target.value as keyof Order); setPage(1)}} className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-1 rounded border`}>
              <option value="date">Дата</option>
              <option value="orderNo">№</option>
              <option value="customer">Клиент</option>
              <option value="total">Сума</option>
              <option value="status">Статус</option>
            </select>
            <select value={sortDir} onChange={e=>{setSortDir(e.target.value as any); setPage(1)}} className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-1 rounded border`}>
              <option value="asc">Възх.</option>
              <option value="desc">Низх.</option>
            </select>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <label>На страница:</label>
            <select value={pageSize} onChange={e=>{setPageSize(Number(e.target.value)); setPage(1)}} className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-1 rounded border`}>
              {[5,10,20,50].map(n=> <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
        <table className="min-w-full text-sm">
          <thead>
            <tr className={`${theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}`}>
              <th className="text-left py-2 pr-4">№</th>
              <th className="text-left py-2 pr-4">Клиент</th>
              <th className="text-left py-2 pr-4">Сума</th>
              <th className="text-left py-2 pr-4">Статус</th>
              <th className="text-left py-2 pr-4">Дата</th>
              <th className="text-right py-2 pl-4">Действия</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(o => (
              <tr key={o.id} className={`${theme === 'dark' ? 'border-t border-slate-700' : 'border-t border-gray-200'}`}>
                <td className="py-2 pr-4">{o.orderNo}</td>
                <td className="py-2 pr-4">{o.customer}</td>
                <td className="py-2 pr-4">{o.total.toFixed(2)} лв.</td>
                <td className="py-2 pr-4">
                  <select value={o.status} onChange={e => updateStatus(o.id, e.target.value as Order['status'])} className={`${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'} px-2 py-1 rounded border`}>
                    <option value="new">Нова</option>
                    <option value="processing">В обработка</option>
                    <option value="shipped">Изпратена</option>
                    <option value="completed">Завършена</option>
                    <option value="cancelled">Отменена</option>
                  </select>
                </td>
                <td className="py-2 pr-4">{new Date(o.date).toLocaleDateString('bg-BG')}</td>
                <td className="py-2 pl-4 text-right">
                  <button onClick={() => openEdit(o)} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-2 py-1 rounded mr-2`}>Редакция</button>
                  <button onClick={() => onDelete(o.id)} className={`${theme === 'dark' ? 'bg-red-700 hover:bg-red-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'} px-2 py-1 rounded`}>Изтрий</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between mt-3 text-sm">
          <div>Страница {currentPage} от {totalPages} (общо {sorted.length})</div>
          <div className="flex gap-2">
            <button disabled={currentPage<=1} onClick={()=>setPage(p=>Math.max(1,p-1))} className={`${theme==='dark'?'bg-slate-700 disabled:opacity-50':'bg-gray-100 disabled:opacity-50'} px-2 py-1 rounded`}>Назад</button>
            <button disabled={currentPage>=totalPages} onClick={()=>setPage(p=>Math.min(totalPages,p+1))} className={`${theme==='dark'?'bg-slate-700 disabled:opacity-50':'bg-gray-100 disabled:opacity-50'} px-2 py-1 rounded`}>Напред</button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className={`${theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'} relative z-10 w-full max-w-lg rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'} p-4`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold">{editingId === null ? 'Нова поръчка' : 'Редакция на поръчка'}</h4>
              <button onClick={() => setShowModal(false)} className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <form onSubmit={onSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">№</label>
                  <input value={form.orderNo} onChange={e => setForm({ ...form, orderNo: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
                </div>
                <div>
                  <label className="text-sm block mb-1">Клиент</label>
                  <input value={form.customer} onChange={e => setForm({ ...form, customer: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-sm block mb-1">Сума</label>
                  <input type="number" min={0} step={0.01} value={form.total} onChange={e => setForm({ ...form, total: Number(e.target.value) })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
                <div>
                  <label className="text-sm block mb-1">Статус</label>
                  <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Order['status'] })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}>
                    <option value="new">Нова</option>
                    <option value="processing">В обработка</option>
                    <option value="shipped">Изпратена</option>
                    <option value="completed">Завършена</option>
                    <option value="cancelled">Отменена</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm block mb-1">Дата</label>
                  <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-4 py-2 rounded`}>
                  Отказ
                </button>
                <button type="submit" className={`${theme === 'dark' ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-emerald-500 hover:bg-emerald-600 text-white'} px-4 py-2 rounded`}>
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
