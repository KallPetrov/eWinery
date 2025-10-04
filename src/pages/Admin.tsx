import React, { useMemo, useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { useToast } from '../contexts/ToastContext'

type Role = 'admin' | 'manager' | 'operator' | 'viewer'
type User = {
  id: number
  name: string
  email: string
  role: Role
  active: boolean
}

const initialUsers: User[] = [
  { id: 1, name: 'Иван Петров', email: 'ivan@ewinery.local', role: 'admin', active: true },
  { id: 2, name: 'Мария Георгиева', email: 'maria@ewinery.local', role: 'manager', active: true },
  { id: 3, name: 'Георги Димитров', email: 'georgi@ewinery.local', role: 'operator', active: false },
]

export default function Admin() {
  const { theme } = useTheme()
  const { show } = useToast()
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState<Omit<User,'id'>>({ name: '', email: '', role: 'viewer', active: true })
  const [sortKey, setSortKey] = useState<keyof User>('name')
  const [sortDir, setSortDir] = useState<'asc'|'desc'>('asc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const openAdd = () => { setEditingId(null); setForm({ name: '', email: '', role: 'viewer', active: true }); setShowModal(true) }
  const openEdit = (u: User) => { setEditingId(u.id); const { id, ...rest } = u; setForm(rest); setShowModal(true) }
  const onDelete = (id: number) => { setUsers(prev => prev.filter(x => x.id !== id)); show({ type: 'success', message: 'Потребителят е изтрит успешно.' }) }
  const onSubmit: React.FormEventHandler = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) { show({ type: 'error', message: 'Име и Email са задължителни.' }); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { show({ type: 'error', message: 'Невалиден email адрес.' }); return }
    if (editingId === null) {
      const newId = Math.max(0, ...users.map(u => u.id)) + 1
      setUsers(prev => [...prev, { id: newId, ...form }])
      show({ type: 'success', message: 'Потребителят е добавен успешно.' })
    } else {
      setUsers(prev => prev.map(u => u.id === editingId ? { id: editingId, ...form } : u))
      show({ type: 'success', message: 'Потребителят е обновен успешно.' })
    }
    setShowModal(false)
  }

  const filtered = useMemo(() => users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  ), [users, search])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a,b) => {
      const av = a[sortKey] as any
      const bv = b[sortKey] as any
      if (typeof av === 'boolean' && typeof bv === 'boolean') return sortDir==='asc' ? Number(av)-Number(bv) : Number(bv)-Number(av)
      return sortDir==='asc' ? String(av ?? '').localeCompare(String(bv ?? '')) : String(bv ?? '').localeCompare(String(av ?? ''))
    })
    return arr
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const paginated = useMemo(() => sorted.slice((currentPage-1)*pageSize, currentPage*pageSize), [sorted, currentPage, pageSize])

  const roleLabel = (r: Role) => ({ admin: 'Админ', manager: 'Мениджър', operator: 'Оператор', viewer: 'Наблюдател' }[r])

  return (
    <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Потребители и роли</h1>
          <div className="flex items-center gap-2">
            <input
              placeholder="Търсене по име или email"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`px-3 py-2 rounded border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}
            />
            <button onClick={openAdd} className={`${theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500 text-white' : 'bg-gray-900 hover:bg-black text-white'} px-3 py-2 rounded text-sm`}>
              Нов потребител
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 overflow-x-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-sm">
            <label>Сортиране:</label>
            <select value={sortKey} onChange={e=>{setSortKey(e.target.value as keyof User); setPage(1)}} className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-1 rounded border`}>
              <option value="name">Име</option>
              <option value="email">Email</option>
              <option value="role">Роля</option>
              <option value="active">Активен</option>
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
              <th className="text-left py-2 pr-4">Email</th>
              <th className="text-left py-2 pr-4">Роля</th>
              <th className="text-left py-2 pr-4">Активен</th>
              <th className="text-right py-2 pl-4">Действия</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(u => (
              <tr key={u.id} className={`${theme === 'dark' ? 'border-t border-slate-700' : 'border-t border-gray-200'}`}>
                <td className="py-2 pr-4">{u.name}</td>
                <td className="py-2 pr-4">{u.email}</td>
                <td className="py-2 pr-4">{roleLabel(u.role)}</td>
                <td className="py-2 pr-4">{u.active ? 'Да' : 'Не'}</td>
                <td className="py-2 pl-4 text-right">
                  <button onClick={() => openEdit(u)} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-2 py-1 rounded mr-2`}>Редакция</button>
                  <button onClick={() => onDelete(u.id)} className={`${theme === 'dark' ? 'bg-red-700 hover:bg-red-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'} px-2 py-1 rounded`}>Изтрий</button>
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
              <h4 className="text-lg font-semibold">{editingId === null ? 'Нов потребител' : 'Редакция на потребител'}</h4>
              <button onClick={() => setShowModal(false)} className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <form onSubmit={onSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">Име</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
                </div>
                <div>
                  <label className="text-sm block mb-1">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">Роля</label>
                  <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value as Role })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}>
                    <option value="admin">Админ</option>
                    <option value="manager">Мениджър</option>
                    <option value="operator">Оператор</option>
                    <option value="viewer">Наблюдател</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <label className="inline-flex items-center gap-2">
                    <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} />
                    <span>Активен</span>
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-4 py-2 rounded`}>
                  Отказ
                </button>
                <button type="submit" className={`${theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500 text-white' : 'bg-gray-900 hover:bg-black text-white'} px-4 py-2 rounded`}>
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
