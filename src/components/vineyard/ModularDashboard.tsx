import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Grid3X3, 
  Map, 
  BarChart3, 
  Target, 
  Cloud, 
  Settings,
  Plus,
  Maximize2,
  Minimize2,
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react';

// Import модулните компоненти
import MapModule from './modules/MapModule';
import AnalyticsModule from './modules/AnalyticsModule';
import WeatherModule from './modules/WeatherModule';
import QualityModule from './modules/QualityModule';
import KPIModule from './modules/KPIModule';
import ActivityModule from './modules/ActivityModule';

interface ModuleConfig {
  id: string;
  title: string;
  icon: any;
  component: React.ComponentType<any>;
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
  color: string;
  visible: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  maximized: boolean;
}

const ModularDashboard = () => {
  const [modules, setModules] = useState<ModuleConfig[]>([
    {
      id: 'kpi',
      title: 'KPI Показатели',
      icon: BarChart3,
      component: KPIModule,
      defaultSize: { width: 4, height: 2 },
      minSize: { width: 2, height: 1 },
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      visible: true,
      position: { x: 0, y: 0 },
      size: { width: 4, height: 2 },
      maximized: false
    },
    {
      id: 'map',
      title: 'Интерактивна карта',
      icon: Map,
      component: MapModule,
      defaultSize: { width: 6, height: 4 },
      minSize: { width: 3, height: 2 },
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      visible: true,
      position: { x: 4, y: 0 },
      size: { width: 6, height: 4 },
      maximized: false
    },
    {
      id: 'weather',
      title: 'Метеорологични данни',
      icon: Cloud,
      component: WeatherModule,
      defaultSize: { width: 3, height: 3 },
      minSize: { width: 2, height: 2 },
      color: 'bg-gradient-to-br from-orange-500 to-orange-600',
      visible: true,
      position: { x: 10, y: 0 },
      size: { width: 3, height: 3 },
      maximized: false
    },
    {
      id: 'analytics',
      title: 'Аналитика',
      icon: BarChart3,
      component: AnalyticsModule,
      defaultSize: { width: 6, height: 3 },
      minSize: { width: 3, height: 2 },
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      visible: true,
      position: { x: 0, y: 2 },
      size: { width: 6, height: 3 },
      maximized: false
    },
    {
      id: 'quality',
      title: 'Контрол на качеството',
      icon: Target,
      component: QualityModule,
      defaultSize: { width: 4, height: 3 },
      minSize: { width: 2, height: 2 },
      color: 'bg-gradient-to-br from-red-500 to-red-600',
      visible: true,
      position: { x: 6, y: 4 },
      size: { width: 4, height: 3 },
      maximized: false
    },
    {
      id: 'activity',
      title: 'Последна активност',
      icon: Eye,
      component: ActivityModule,
      defaultSize: { width: 3, height: 4 },
      minSize: { width: 2, height: 2 },
      color: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
      visible: true,
      position: { x: 10, y: 3 },
      size: { width: 3, height: 4 },
      maximized: false
    }
  ]);

  const [layoutMode, setLayoutMode] = useState<'grid' | 'free'>('grid');

  const toggleModuleVisibility = (moduleId: string) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId 
        ? { ...module, visible: !module.visible }
        : module
    ));
  };

  const maximizeModule = (moduleId: string) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId 
        ? { ...module, maximized: !module.maximized }
        : module
    ));
  };

  const resetLayout = () => {
    setModules(prev => prev.map(module => ({
      ...module,
      size: module.defaultSize,
      maximized: false,
      visible: true
    })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Винарска Управленска Платформа
            </h1>
            <p className="text-slate-600 mt-2">Модулен дашборд за управление на лозови масиви</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant={layoutMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLayoutMode('grid')}
              className="flex items-center space-x-2"
            >
              <Grid3X3 className="w-4 h-4" />
              <span>Мрежа</span>
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={resetLayout}
              className="flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Нулиране</span>
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <Settings className="w-4 h-4" />
              <span>Настройки</span>
            </Button>
          </div>
        </div>

        {/* Module Controls */}
        <div className="flex flex-wrap gap-3 p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-white/20">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <div key={module.id} className="flex items-center space-x-2">
                <Button
                  variant={module.visible ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleModuleVisibility(module.id)}
                  className={`flex items-center space-x-2 ${
                    module.visible 
                      ? `${module.color} text-white border-0 shadow-lg` 
                      : 'bg-white/80 text-slate-600 border-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{module.title}</span>
                  {module.visible ? (
                    <Eye className="w-3 h-3" />
                  ) : (
                    <EyeOff className="w-3 h-3" />
                  )}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-12 gap-6 auto-rows-fr">
        {modules
          .filter(module => module.visible)
          .map((module) => {
            const Component = module.component;
            const Icon = module.icon;
            
            return (
              <Card
                key={module.id}
                className={`
                  ${module.maximized 
                    ? 'col-span-12 row-span-6' 
                    : `col-span-${Math.min(module.size.width, 12)} row-span-${module.size.height}`
                  }
                  group relative overflow-hidden border-0 shadow-xl
                  bg-white/80 backdrop-blur-sm
                  hover:shadow-2xl hover:scale-[1.02] 
                  transition-all duration-300 ease-out
                `}
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)`,
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}
              >
                {/* Module Header */}
                <CardHeader className="pb-3 relative">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${module.color} shadow-lg`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-slate-800 font-semibold">{module.title}</span>
                    </CardTitle>
                    
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => maximizeModule(module.id)}
                        className="h-8 w-8 p-0 hover:bg-slate-100"
                      >
                        {module.maximized ? (
                          <Minimize2 className="w-4 h-4" />
                        ) : (
                          <Maximize2 className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  
                  {/* Decorative gradient line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 ${module.color} opacity-60`}></div>
                </CardHeader>

                {/* Module Content */}
                <CardContent className="pt-0 h-full">
                  <div className="h-full">
                    <Component maximized={module.maximized} />
                  </div>
                </CardContent>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </Card>
            );
          })}
      </div>

      {/* Add Module Button */}
      <div className="fixed bottom-8 right-8">
        <Button
          size="lg"
          className="rounded-full w-14 h-14 shadow-2xl bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 border-0"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};

export default ModularDashboard;