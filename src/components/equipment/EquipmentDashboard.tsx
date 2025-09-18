import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Wrench, CheckCircle, AlertTriangle, Calendar as CalendarIcon } from 'lucide-react';
import MaintenanceCalendar from './MaintenanceCalendar';

type EquipmentStatsProps = {
  assets: any[];
  tickets: any[];
  theme: 'light' | 'dark';
  onEventClick?: (eventId: number) => void;
  onDateClick?: (date: Date) => void;
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export default function EquipmentDashboard({ assets, tickets, theme, onEventClick, onDateClick }: EquipmentStatsProps) {
  // Stats calculation
  const stats = {
    total: assets.length,
    active: assets.filter(a => a.status === 'active').length,
    inMaintenance: assets.filter(a => a.status === 'maintenance').length,
    openTickets: tickets.filter(t => t.status !== 'done').length,
  };

  // Chart data
  const typeDistribution = Object.entries(
    assets.reduce((acc: Record<string, number>, asset) => {
      acc[asset.type] = (acc[asset.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([type, count]) => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    value: count as number,
    color: COLORS[type.length % COLORS.length]
  }));

  // Prepare maintenance events
  const maintenanceEvents = tickets
    .filter(t => t.dueDate)
    .map(ticket => ({
      id: ticket.id,
      title: ticket.title,
      start: ticket.dueDate,
      priority: ticket.priority || 'medium',
      status: ticket.status as 'completed' | 'in_progress' | 'scheduled' || 'scheduled'
    }));

  // Handle event click
  const handleEventClick = (eventId: number) => {
    if (onEventClick) onEventClick(eventId);
  };

  // Handle date click
  const handleDateClick = (date: Date) => {
    if (onDateClick) onDateClick(date);
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Общо оборудване"
          value={stats.total}
          icon={<Wrench className="w-5 h-5" />}
          theme={theme}
          color="blue"
        />
        <StatCard 
          title="Активно" 
          value={stats.active} 
          icon={<CheckCircle size={20} />}
          theme={theme}
          color="green"
        />
        <StatCard 
          title="В поддръжка" 
          value={stats.inMaintenance} 
          icon={<Wrench size={20} />}
          theme={theme}
          color="yellow"
        />
        <StatCard 
          title="Активни заявки" 
          value={stats.openTickets} 
          icon={<AlertTriangle size={20} />}
          theme={theme}
          color="red"
        />
      </div>

      {/* Charts and Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Разпределение по тип" theme={theme}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={(props) => {
                    const { name, percent } = props as { name: string; percent: number };
                    return `${name}: ${(percent * 100).toFixed(0)}%`;
                  }}
                >
                  {typeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any) => [`${value} бр.`, 'Брой']}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow`}>
          <h3 className="text-lg font-medium mb-4">Предстоящи поддръжки</h3>
          <div className="space-y-2">
            {tickets
              .filter(t => t.status !== 'done' && t.dueDate)
              .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
              .slice(0, 5)
              .map(ticket => (
                <div 
                  key={ticket.id}
                  className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'} border-l-4 ${
                    ticket.priority === 'high' 
                      ? 'border-red-500' 
                      : ticket.priority === 'medium' 
                        ? 'border-yellow-500' 
                        : 'border-blue-500'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{ticket.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {assets.find(a => a.id === ticket.assetId)?.name || 'Неизвестно оборудване'}
                      </p>
                    </div>
                    <div className="text-sm text-right">
                      <div className="flex items-center justify-end">
                        <CalendarIcon size={14} className="mr-1" />
                        {new Date(ticket.dueDate).toLocaleDateString('bg-BG')}
                      </div>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs mt-1 ${
                        ticket.priority === 'high'
                          ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200'
                          : ticket.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200'
                            : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200'
                      }`}>
                        {ticket.priority === 'high' ? 'Висок' : ticket.priority === 'medium' ? 'Среден' : 'Нисък'} приоритет
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            {tickets.filter(t => t.status !== 'done').length === 0 && (
              <div className="text-center py-4 text-gray-500 dark:text-gray-400">
                Няма предстоящи задачи за поддръжка
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Calendar Section */}
      <div className="mt-6">
        <MaintenanceCalendar 
          events={maintenanceEvents}
          onEventClick={handleEventClick}
          onDateClick={handleDateClick}
        />
      </div>
    </div>
  );
}

// Helper Components
const StatCard = ({ title, value, icon, theme, color = 'blue' }: any) => {
  const colorClasses = {
    blue: 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/50',
    green: 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/50',
    yellow: 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/50',
    red: 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/50',
  };

  return (
    <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-white shadow'}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className={`text-2xl font-bold ${color ? colorClasses[color as keyof typeof colorClasses].split(' ')[0] : ''}`}>
            {value}
          </p>
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color as keyof typeof colorClasses]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

const ChartCard = ({ title, children, theme }: any) => (
  <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-white shadow'}`}>
    <h3 className="text-lg font-medium mb-4">{title}</h3>
    {children}
  </div>
);
