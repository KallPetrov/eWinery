import React, { useMemo, useState } from 'react'
import InteractiveMap from '../components/vineyard/InteractiveMap'
import WeatherWidget from '../components/vineyard/WeatherWidget'
import AnalyticsPanelNew from '../components/vineyard/AnalyticsPanelNew'
import { useTheme } from '../contexts/ThemeContext'
import { Link } from 'react-router-dom'
import { useToast } from '../contexts/ToastContext'

type Parcel = {
  id: number
  name: string
  variety: string
  areaHa: number
  ageYears: number
}

const initialParcels: Parcel[] = [
  { id: 1, name: 'Парцел А1', variety: 'Каберне Совиньон', areaHa: 12.5, ageYears: 9 },
  { id: 2, name: 'Парцел Б2', variety: 'Мерло', areaHa: 8.2, ageYears: 7 },
  { id: 3, name: 'Парцел В3', variety: 'Шардоне', areaHa: 6.1, ageYears: 6 },
]

export default function Vineyards() {
  const { theme } = useTheme()
  const { show } = useToast()
  const [parcels, setParcels] = useState<Parcel[]>(initialParcels)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState<Omit<Parcel,'id'>>({ name: '', variety: '', areaHa: 1, ageYears: 1 })
  const [sortKey, setSortKey] = useState<keyof Parcel>('name')
  const [sortDir, setSortDir] = useState<'asc'|'desc'>('asc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedParcelId, setSelectedParcelId] = useState<number | null>(null)

  const openAdd = () => { setEditingId(null); setForm({ name: '', variety: '', areaHa: 1, ageYears: 1 }); setShowModal(true) }
  const openEdit = (p: Parcel) => { setEditingId(p.id); const { id, ...rest } = p; setForm(rest); setShowModal(true) }
  const onDelete = (id: number) => { setParcels(prev => prev.filter(p => p.id !== id)); show({ type: 'success', message: 'Парцелът е изтрит успешно.' }) }
  const onSubmit: React.FormEventHandler = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.variety.trim()) { show({ type: 'error', message: 'Име и Сорт са задължителни.' }); return }
    if (form.areaHa < 0 || form.ageYears < 0) { show({ type: 'error', message: 'Площ/Възраст не могат да са отрицателни.' }); return }
    if (editingId === null) {
      const newId = Math.max(0, ...parcels.map(p => p.id)) + 1
      setParcels(prev => [...prev, { id: newId, ...form }])
      show({ type: 'success', message: 'Парцелът е добавен успешно.' })
    } else {
      setParcels(prev => prev.map(p => p.id === editingId ? { id: editingId, ...form } : p))
      show({ type: 'success', message: 'Парцелът е обновен успешно.' })
    }
    setShowModal(false)
  }

  const filtered = useMemo(() => parcels.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.variety.toLowerCase().includes(search.toLowerCase())
  ), [parcels, search])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a,b) => {
      const av = a[sortKey] as any
      const bv = b[sortKey] as any
      if (typeof av === 'number' && typeof bv === 'number') return sortDir==='asc'? av-bv : bv-av
      return sortDir==='asc' ? String(av ?? '').localeCompare(String(bv ?? '')) : String(bv ?? '').localeCompare(String(av ?? ''))
    })
    return arr
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const paginated = useMemo(() => sorted.slice((currentPage-1)*pageSize, currentPage*pageSize), [sorted, currentPage, pageSize])

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <InteractiveMap className="lg:col-span-2" selectedParcelId={selectedParcelId ?? null} onSelectParcel={(id) => setSelectedParcelId(id)} />
        <div className="space-y-6">
          <WeatherWidget />
          <AnalyticsPanelNew />
        </div>
      </div>

      <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Парцели</h2>
            <div className="flex items-center gap-2">
              <input
                placeholder="Търсене по име или сорт"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`px-3 py-2 rounded border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
              />
              <button onClick={openAdd} className={`${theme === 'dark' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-green-500 hover:bg-green-600 text-white'} px-3 py-2 rounded text-sm`}>
                Добави парцел
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 overflow-x-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm">
              <label>Сортиране:</label>
              <select value={sortKey} onChange={e=>{setSortKey(e.target.value as keyof Parcel); setPage(1)}} className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-1 rounded border`}>
                <option value="name">Име</option>
                <option value="variety">Сорт</option>
                <option value="areaHa">Площ</option>
                <option value="ageYears">Възраст</option>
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
                <th className="text-left py-2 pr-4">Име</th>
                <th className="text-left py-2 pr-4">Сорт</th>
                <th className="text-left py-2 pr-4">Площ (ха)</th>
                <th className="text-left py-2 pr-4">Възраст (г.)</th>
                <th className="text-right py-2 pl-4">Действия</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(p => (
                <tr
                  key={p.id}
                  onClick={() => setSelectedParcelId(p.id)}
                  className={`${theme === 'dark' ? 'border-t border-slate-700' : 'border-t border-gray-200'} ${selectedParcelId===p.id ? (theme==='dark'?'bg-slate-700/40':'bg-emerald-50/70') : ''} cursor-pointer`}
                  title="Клик за подчертаване на парцела на картата"
                >
                  <td className="py-2 pr-4"><Link to={`/vineyards/${p.id}`} className={`${theme==='dark'?'text-emerald-400 hover:underline':'text-emerald-700 hover:underline'}`}>{p.name}</Link></td>
                  <td className="py-2 pr-4">{p.variety}</td>
                  <td className="py-2 pr-4">{p.areaHa}</td>
                  <td className="py-2 pr-4">{p.ageYears}</td>
                  <td className="py-2 pl-4 text-right">
                    <button onClick={() => openEdit(p)} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-2 py-1 rounded mr-2`}>Редакция</button>
                    <button onClick={() => onDelete(p.id)} className={`${theme === 'dark' ? 'bg-red-700 hover:bg-red-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'} px-2 py-1 rounded`}>Изтрий</button>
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
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className={`${theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'} relative z-10 w-full max-w-lg rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'} p-4`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold">{editingId === null ? 'Добави парцел' : 'Редакция на парцел'}</h4>
              <button onClick={() => setShowModal(false)} className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="text-sm block mb-1">Име</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
              </div>
              <div>
                <label className="text-sm block mb-1">Сорт</label>
                <input value={form.variety} onChange={e => setForm({ ...form, variety: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">Площ (ха)</label>
                  <input type="number" min={0} step={0.1} value={form.areaHa} onChange={e => setForm({ ...form, areaHa: Number(e.target.value) })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
                <div>
                  <label className="text-sm block mb-1">Възраст (г.)</label>
                  <input type="number" min={0} step={1} value={form.ageYears} onChange={e => setForm({ ...form, ageYears: Number(e.target.value) })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-4 py-2 rounded`}>
                  Отказ
                </button>
                <button type="submit" className={`${theme === 'dark' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-green-500 hover:bg-green-600 text-white'} px-4 py-2 rounded`}>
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
