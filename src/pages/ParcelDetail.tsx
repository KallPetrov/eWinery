import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import { MapPin, Sprout, Calendar, Activity as ActivityIcon } from 'lucide-react'

export default function ParcelDetail() {
  const { id } = useParams()
  const { theme } = useTheme()
  const pid = Number(id)

  // Demo data (локално, без бекенд)
  const parcel = {
    id: pid,
    name: `Парцел ${pid || 'A1'}`,
    variety: pid % 3 === 0 ? 'Шардоне' : pid % 3 === 1 ? 'Каберне Совиньон' : 'Мерло',
    areaHa: 8 + (pid % 5),
    ageYears: 5 + (pid % 10),
    coords: '42.70, 23.32'
  }

  const activities = [
    { id: 1, title: 'Пръскане срещу болести', dueDate: '2025-09-20', status: 'in-progress' },
    { id: 2, title: 'Лабораторен анализ', dueDate: '2025-09-25', status: 'pending' },
  ]

  const quality = [
    { date: '2025-09-10', ph: 3.4, sugar: 22.1, acidity: 6.1 },
    { date: '2025-09-15', ph: 3.5, sugar: 22.8, acidity: 6.0 },
  ]

  return (
    <div className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
      <div className={`mb-4 flex items-center justify-between`}>
        <h1 className="text-xl font-semibold">Детайли за парцел</h1>
        <Link to="/vineyards" className={`${theme==='dark'?'bg-slate-700 hover:bg-slate-600':'bg-gray-100 hover:bg-gray-200'} px-3 py-2 rounded text-sm`}>← Назад</Link>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6`}>
        <div className={`${theme==='dark'?'bg-slate-800 border-slate-700':'bg-white border-gray-200'} p-4 rounded-lg border md:col-span-2`}>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className={theme==='dark'? 'text-emerald-400' : 'text-emerald-600'} />
            <h2 className="font-medium">Основна информация</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><div className="text-gray-500">Име</div><div className="font-medium">{parcel.name}</div></div>
            <div><div className="text-gray-500">Сорт</div><div className="font-medium">{parcel.variety}</div></div>
            <div><div className="text-gray-500">Площ (ха)</div><div className="font-medium">{parcel.areaHa}</div></div>
            <div><div className="text-gray-500">Възраст (г.)</div><div className="font-medium">{parcel.ageYears}</div></div>
            <div><div className="text-gray-500">Координати</div><div className="font-medium">{parcel.coords}</div></div>
          </div>
        </div>
        <div className={`${theme==='dark'?'bg-slate-800 border-slate-700':'bg-white border-gray-200'} p-4 rounded-lg border`}>
          <div className="flex items-center gap-2 mb-2">
            <Sprout className={theme==='dark'? 'text-green-400' : 'text-green-600'} />
            <h2 className="font-medium">Бързи действия</h2>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <Link to={`/activities?parcel=${encodeURIComponent(parcel.name)}`} className={`${theme==='dark'?'bg-orange-600 hover:bg-orange-700 text-white':'bg-orange-500 hover:bg-orange-600 text-white'} px-3 py-2 rounded flex items-center gap-2`}>
              <ActivityIcon className="w-4 h-4" /> Към активностите
            </Link>
            <Link to={`/quality?parcel=${encodeURIComponent(parcel.name)}`} className={`${theme==='dark'?'bg-purple-600 hover:bg-purple-700 text-white':'bg-purple-500 hover:bg-purple-600 text-white'} px-3 py-2 rounded flex items-center gap-2`}>
              <Calendar className="w-4 h-4" /> Към качеството
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className={`${theme==='dark'?'bg-slate-800 border-slate-700':'bg-white border-gray-200'} p-4 rounded-lg border`}>
          <h3 className="font-medium mb-3">Последни активности</h3>
          <div className="space-y-2 text-sm">
            {activities.map(a => (
              <div key={a.id} className={`${theme==='dark'?'bg-slate-700':'bg-gray-50'} rounded p-2 flex items-center justify-between`}>
                <div>
                  <div className="font-medium">{a.title}</div>
                  <div className="text-gray-500">Срок: {new Date(a.dueDate).toLocaleDateString('bg-BG')}</div>
                </div>
                <div className={`text-xs px-2 py-1 rounded ${a.status==='in-progress'?'bg-yellow-100 text-yellow-700':a.status==='pending'?'bg-blue-100 text-blue-700':'bg-gray-100 text-gray-700'}`}>{a.status}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={`${theme==='dark'?'bg-slate-800 border-slate-700':'bg-white border-gray-200'} p-4 rounded-lg border`}>
          <h3 className="font-medium mb-3">Последни измервания</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className={theme==='dark'?'text-slate-300':'text-gray-600'}>
                <th className="text-left py-1 pr-2">Дата</th>
                <th className="text-left py-1 pr-2">pH</th>
                <th className="text-left py-1 pr-2">Brix</th>
                <th className="text-left py-1 pr-2">Киселинност</th>
              </tr>
            </thead>
            <tbody>
              {quality.map(q => (
                <tr key={q.date} className={theme==='dark'?'border-t border-slate-700':'border-t border-gray-200'}>
                  <td className="py-1 pr-2">{new Date(q.date).toLocaleDateString('bg-BG')}</td>
                  <td className="py-1 pr-2">{q.ph}</td>
                  <td className="py-1 pr-2">{q.sugar}</td>
                  <td className="py-1 pr-2">{q.acidity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
