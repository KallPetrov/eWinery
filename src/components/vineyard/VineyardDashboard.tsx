import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  MapPin, 
  Thermometer, 
  Droplets, 
  Sun, 
  Cloud, 
  AlertTriangle,
  TrendingUp,
  Calendar,
  Grape,
  BarChart3,
  Leaf,
  Activity,
  Settings,
  Bell,
  Search,
  Filter,
  Download,
  Plus,
  Eye,
  Users,
  Zap,
  Target,
  Home,
  Map,
  PieChart as PieChartIcon,
  FileText,
  Menu,
  X
} from 'lucide-react';

// Mock data for charts
const temperatureData = [
  { name: 'Пон', temp: 22, humidity: 65 },
  { name: 'Вт', temp: 25, humidity: 58 },
  { name: 'Ср', temp: 28, humidity: 52 },
  { name: 'Чет', temp: 24, humidity: 61 },
  { name: 'Пет', temp: 26, humidity: 55 },
  { name: 'Съб', temp: 29, humidity: 48 },
  { name: 'Нед', temp: 27, humidity: 53 }
];

const yieldData = [
  { month: 'Май', yield: 2.1, target: 2.5 },
  { month: 'Юни', yield: 3.2, target: 3.0 },
  { month: 'Юли', yield: 4.8, target: 4.5 },
  { month: 'Авг', yield: 6.2, target: 6.0 },
  { month: 'Сеп', yield: 8.1, target: 7.8 },
  { month: 'Окт', yield: 5.4, target: 5.2 }
];

const varietyData = [
  { name: 'Мерло', value: 35, color: '#8B5CF6' },
  { name: 'Каберне Совиньон', value: 28, color: '#06B6D4' },
  { name: 'Шардоне', value: 22, color: '#10B981' },
  { name: 'Пино Ноар', value: 15, color: '#F59E0B' }
];

const qualityData = [
  { parameter: 'Захар', value: 23.5, optimal: 24, unit: '°Brix' },
  { parameter: 'Киселинност', value: 6.2, optimal: 6.5, unit: 'g/L' },
  { parameter: 'pH', value: 3.4, optimal: 3.5, unit: '' },
  { parameter: 'Танини', value: 2.8, optimal: 3.0, unit: 'g/L' }
];

const VineyardDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');

  const sidebarItems = [
    { id: 'dashboard', label: 'Дашборд', icon: Home },
    { id: 'map', label: 'Карта', icon: Map },
    { id: 'analytics', label: 'Аналитика', icon: BarChart3 },
    { id: 'quality', label: 'Качество', icon: Target },
    { id: 'reports', label: 'Отчети', icon: FileText },
    { id: 'settings', label: 'Настройки', icon: Settings }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300 flex flex-col`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <Grape className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-gray-900">VineyardPro</h1>
                  <p className="text-xs text-gray-500">Управление</p>
                </div>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1"
            >
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeView === item.id
                      ? 'bg-green-100 text-green-700 border border-green-200'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {sidebarOpen && <span className="font-medium">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </nav>

        {/* User Profile */}
        {sidebarOpen && (
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=vineyard" />
                <AvatarFallback>ВМ</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Винарски Мениджър</p>
                <p className="text-xs text-gray-500 truncate">manager@vineyard.bg</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Лозови масиви</h1>
              <p className="text-gray-600">Преглед на производството за септември 2024</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Търсене..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Филтри
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Експорт
              </Button>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Нов парцел
              </Button>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">
          {activeView === 'dashboard' && (
            <div className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Общ добив</p>
                        <p className="text-3xl font-bold text-gray-900">2,847 кг</p>
                        <p className="text-sm text-green-600 flex items-center mt-1">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          +12.5% от миналата година
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Grape className="w-6 h-6 text-green-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Активни парцели</p>
                        <p className="text-3xl font-bold text-gray-900">24</p>
                        <p className="text-sm text-blue-600 flex items-center mt-1">
                          <Eye className="w-4 h-4 mr-1" />
                          3 готови за бране
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Средна температура</p>
                        <p className="text-3xl font-bold text-gray-900">26°C</p>
                        <p className="text-sm text-orange-600 flex items-center mt-1">
                          <Thermometer className="w-4 h-4 mr-1" />
                          Оптимални условия
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Sun className="w-6 h-6 text-orange-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Качествен индекс</p>
                        <p className="text-3xl font-bold text-gray-900">94%</p>
                        <p className="text-sm text-purple-600 flex items-center mt-1">
                          <Target className="w-4 h-4 mr-1" />
                          Отличен резултат
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Zap className="w-6 h-6 text-purple-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Temperature & Humidity Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Thermometer className="w-5 h-5 mr-2 text-orange-500" />
                      Температура и влажност
                    </CardTitle>
                    <CardDescription>Последните 7 дни</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={temperatureData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="name" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e5e7eb',
                            borderRadius: '8px'
                          }} 
                        />
                        <Line 
                          type="monotone" 
                          dataKey="temp" 
                          stroke="#f97316" 
                          strokeWidth={3}
                          dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
                          name="Температура (°C)"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="humidity" 
                          stroke="#06b6d4" 
                          strokeWidth={3}
                          dot={{ fill: '#06b6d4', strokeWidth: 2, r: 4 }}
                          name="Влажност (%)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Grape Varieties Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <PieChartIcon className="w-5 h-5 mr-2 text-purple-500" />
                      Разпределение на сортове
                    </CardTitle>
                    <CardDescription>По площ в хектари</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={varietyData}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}%`}
                        >
                          {varietyData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Yield Forecast & Quality Parameters */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Yield Forecast */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="w-5 h-5 mr-2 text-green-500" />
                      Прогноза за добив
                    </CardTitle>
                    <CardDescription>Реален vs. планиран добив (тонове)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={yieldData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="month" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e5e7eb',
                            borderRadius: '8px'
                          }} 
                        />
                        <Bar dataKey="yield" fill="#10b981" name="Реален добив" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="target" fill="#e5e7eb" name="Планиран добив" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Quality Parameters */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="w-5 h-5 mr-2 text-red-500" />
                      Качествени показатели
                    </CardTitle>
                    <CardDescription>Текущи стойности</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {qualityData.map((param, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">{param.parameter}</span>
                          <span className="text-sm text-gray-900">
                            {param.value}{param.unit} / {param.optimal}{param.unit}
                          </span>
                        </div>
                        <Progress 
                          value={(param.value / param.optimal) * 100} 
                          className="h-2"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Текуща стойност</span>
                          <span className={
                            param.value >= param.optimal * 0.9 
                              ? "text-green-600" 
                              : "text-orange-600"
                          }>
                            {param.value >= param.optimal * 0.9 ? "Отлично" : "Внимание"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-blue-500" />
                    Последна активност
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { action: "Нов лабораторен анализ", parcel: "Парцел Север", time: "преди 2 часа", status: "success" },
                      { action: "Метеорологично предупреждение", parcel: "Всички парцели", time: "преди 4 часа", status: "warning" },
                      { action: "Завършен гроздобер", parcel: "Парцел Изток", time: "преди 1 ден", status: "success" },
                      { action: "Планирано напояване", parcel: "Парцел Юг", time: "преди 2 дни", status: "info" }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-3 h-3 rounded-full ${
                          activity.status === 'success' ? 'bg-green-500' :
                          activity.status === 'warning' ? 'bg-orange-500' :
                          activity.status === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                          <p className="text-xs text-gray-500">{activity.parcel} • {activity.time}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Other views placeholder */}
          {activeView !== 'dashboard' && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {activeView === 'map' && <Map className="w-8 h-8 text-gray-400" />}
                  {activeView === 'analytics' && <BarChart3 className="w-8 h-8 text-gray-400" />}
                  {activeView === 'quality' && <Target className="w-8 h-8 text-gray-400" />}
                  {activeView === 'reports' && <FileText className="w-8 h-8 text-gray-400" />}
                  {activeView === 'settings' && <Settings className="w-8 h-8 text-gray-400" />}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {sidebarItems.find(item => item.id === activeView)?.label}
                </h3>
                <p className="text-gray-500">Този модул ще бъде разработен скоро</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default VineyardDashboard;