import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MapModule from './modules/MapModule';
import WeatherModule from './modules/WeatherModule';
import AnalyticsModule from './modules/AnalyticsModule';
import QualityModule from './modules/QualityModule';
import KPIModule from './modules/KPIModule';
import ActivityModule from './ActivityModule';
import InventoryModule from './InventoryModule';
import ProductionModule from './ProductionModule';
import StaffModule from './StaffModule';
import FinanceModule from './FinanceModule';
import IoTModule from './IoTModule';
import QualityLabModule from './QualityLabModule';
import WarehouseModule from './WarehouseModule';
import SalesModule from './SalesModule';
import ForecastModule from './ForecastModule';
import ReportsModule from './ReportsModule';
import { 
  Map, 
  Cloud, 
  BarChart3, 
  FlaskConical, 
  ListTodo, 
  TrendingUp,
  Package,
  Factory,
  Users,
  DollarSign,
  Cpu,
  Microscope,
  Warehouse,
  ShoppingCart,
  Brain,
  FileText
} from 'lucide-react';

export default function ModularDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Винарска Управленска Платформа
          </h1>
          <p className="text-slate-300">
            Модулна система за управление на лозови масиви
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-8 lg:grid-cols-16 gap-2 bg-slate-800/50 p-2">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Преглед</span>
            </TabsTrigger>
            <TabsTrigger value="map" className="flex items-center gap-2">
              <Map className="w-4 h-4" />
              <span className="hidden sm:inline">Карта</span>
            </TabsTrigger>
            <TabsTrigger value="weather" className="flex items-center gap-2">
              <Cloud className="w-4 h-4" />
              <span className="hidden sm:inline">Метео</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Анализи</span>
            </TabsTrigger>
            <TabsTrigger value="quality" className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4" />
              <span className="hidden sm:inline">Качество</span>
            </TabsTrigger>
            <TabsTrigger value="activities" className="flex items-center gap-2">
              <ListTodo className="w-4 h-4" />
              <span className="hidden sm:inline">Дейности</span>
            </TabsTrigger>
            <TabsTrigger value="inventory" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">Инвентар</span>
            </TabsTrigger>
            <TabsTrigger value="production" className="flex items-center gap-2">
              <Factory className="w-4 h-4" />
              <span className="hidden sm:inline">Производство</span>
            </TabsTrigger>
            <TabsTrigger value="staff" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Персонал</span>
            </TabsTrigger>
            <TabsTrigger value="finance" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              <span className="hidden sm:inline">Финанси</span>
            </TabsTrigger>
            <TabsTrigger value="warehouse" className="flex items-center gap-2">
              <Warehouse className="w-4 h-4" />
              <span className="hidden sm:inline">Склад</span>
            </TabsTrigger>
            <TabsTrigger value="sales" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Продажби</span>
            </TabsTrigger>
            <TabsTrigger value="iot" className="flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span className="hidden sm:inline">IoT</span>
            </TabsTrigger>
            <TabsTrigger value="lab" className="flex items-center gap-2">
              <Microscope className="w-4 h-4" />
              <span className="hidden sm:inline">Лаборатория</span>
            </TabsTrigger>
            <TabsTrigger value="forecast" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              <span className="hidden sm:inline">Прогнози</span>
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Отчети</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <KPIModule />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MapModule />
              <WeatherModule />
            </div>
          </TabsContent>

          <TabsContent value="map">
            <MapModule />
          </TabsContent>

          <TabsContent value="weather">
            <WeatherModule />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsModule />
          </TabsContent>

          <TabsContent value="quality">
            <QualityModule />
          </TabsContent>

          <TabsContent value="activities">
            <ActivityModule />
          </TabsContent>

          <TabsContent value="inventory">
            <InventoryModule />
          </TabsContent>

          <TabsContent value="production">
            <ProductionModule />
          </TabsContent>

          <TabsContent value="staff">
            <StaffModule />
          </TabsContent>

          <TabsContent value="finance">
            <FinanceModule />
          </TabsContent>

          <TabsContent value="warehouse">
            <WarehouseModule />
          </TabsContent>

          <TabsContent value="sales">
            <SalesModule />
          </TabsContent>

          <TabsContent value="iot">
            <IoTModule />
          </TabsContent>

          <TabsContent value="lab">
            <QualityLabModule />
          </TabsContent>

          <TabsContent value="forecast">
            <ForecastModule />
          </TabsContent>

          <TabsContent value="reports">
            <ReportsModule />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}