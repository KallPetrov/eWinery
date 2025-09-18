import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import { Sun, Moon, Bell } from 'lucide-react'
import ToastViewport from '../components/ui/ToastViewport'

export default function MainLayout() {
  const { theme, toggleTheme } = useTheme()

  const linkBase = 'px-3 py-2 rounded-md text-sm font-medium'
  const activeClass = theme === 'dark' ? 'bg-slate-700 text-white' : 'bg-gray-200 text-gray-900'
  const inactiveClass = theme === 'dark' ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-100'

  const [openNotif, setOpenNotif] = React.useState(false)

  return (
    <div className={theme === 'dark' ? 'bg-slate-900 text-white min-h-screen' : 'bg-gray-50 text-gray-900 min-h-screen'}>
      <header className={theme === 'dark' ? 'border-b border-slate-800' : 'border-b border-gray-200'}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="text-lg font-bold">🍇 eWinery</div>
          <nav className="flex items-center gap-2">
            <NavLink to="/" end className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Дашборд
            </NavLink>
            <NavLink to="/vineyards" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Лозови масиви
            </NavLink>
            <NavLink to="/quality" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Качество
            </NavLink>
            <NavLink to="/activities" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Активности
            </NavLink>
            <NavLink to="/warehouses" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Складове
            </NavLink>
            <NavLink to="/production" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Производство
            </NavLink>
            <NavLink to="/batch-tracking" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Проследяване на партиди
            </NavLink>
            <NavLink to="/equipment" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Оборудване
            </NavLink>
            <NavLink to="/sales" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Продажби
            </NavLink>
            <NavLink to="/admin" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Админ
            </NavLink>
            <NavLink to="/reports" className={({ isActive }) => `${linkBase} ${isActive ? activeClass : inactiveClass}`}>
              Отчети
            </NavLink>
          </nav>
          <div className="flex items-center gap-2 relative">
            <button
              onClick={() => setOpenNotif((v) => !v)}
              className={theme === 'dark' ? 'p-2 rounded bg-white/10 border border-white/20' : 'p-2 rounded bg-white border border-gray-200'}
              aria-label="Notifications"
            >
              <Bell className={theme === 'dark' ? 'w-5 h-5 text-slate-100' : 'w-5 h-5 text-slate-600'} />
            </button>
            {openNotif && (
              <div className={`${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} absolute top-10 right-12 w-72 rounded-md border shadow-lg z-10`}
                   onMouseLeave={() => setOpenNotif(false)}
              >
                <div className="px-3 py-2 font-semibold">Известия</div>
                <div className={theme === 'dark' ? 'divide-y divide-slate-700' : 'divide-y divide-gray-200'}>
                  <div className="px-3 py-2 text-sm">Нова задача е добавена в Активности</div>
                  <div className="px-3 py-2 text-sm">Добавено е ново лабораторно измерване</div>
                  <div className="px-3 py-2 text-sm">Поръчка SO-1004 е маркирана като изпратена</div>
                </div>
              </div>
            )}
            <button
              onClick={toggleTheme}
              className={theme === 'dark' ? 'p-2 rounded bg-white/10 border border-white/20' : 'p-2 rounded bg-white border border-gray-200'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto p-6">
        <Outlet />
      </main>
      {/* Global Toasts */}
      <ToastViewport />
    </div>
  )
}
