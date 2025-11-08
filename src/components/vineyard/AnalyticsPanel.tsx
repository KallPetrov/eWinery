import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ExportButton from '@/components/common/ExportButton';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Grape, Calendar, BarChart3 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Download, Calendar } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ToastProvider } from '@/contexts/ToastContext';

interface AnalyticsPanelProps {
  data?: {
    varieties: Array<{ name: string; percentage: number; color: string }>;
    ageDistribution: Array<{ range: string; count: number }>;
    yieldForecast: Array<{ month: string; expected: number; actual?: number }>;
  };
}

const AnalyticsPanelContent = ({ data = defaultData }: AnalyticsPanelProps) => {
  const [activeTab, setActiveTab] = useState("varieties");
  const [timeRange, setTimeRange] = useState("year");
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header with Export */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Аналитичен панел</h2>
          <p className="text-gray-600 dark:text-gray-400">Детайлна статистика и прогнози</p>
        </div>
        <ExportButton 
          data={[...varietyData, ...ageData, ...yieldData]}
          filename="analytics-report"
          chartId="analytics-charts"
          variant="outline"
        />
      </div>

      <Card className="w-full max-w-4xl bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200 shadow-lg">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-purple-900">Аналитичен панел</CardTitle>
              <CardDescription className="text-purple-700">
                Анализ на лозови масиви и прогнози
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[120px] bg-white/70">
                  <SelectValue placeholder="Период" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="month">Месец</SelectItem>
                  <SelectItem value="quarter">Тримесечие</SelectItem>
                  <SelectItem value="year">Година</SelectItem>
                  <SelectItem value="custom">По избор</SelectItem>
                </SelectContent>
              </Select>

              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="icon" className="bg-white/70">
                    <Calendar className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <Button variant="outline" size="sm" className="bg-white/70">
                <Download className="mr-2 h-4 w-4" />
                Експорт
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white/70">
              <TabsTrigger value="varieties" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">Сортове</TabsTrigger>
              <TabsTrigger value="age" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">Възраст на лозята</TabsTrigger>
              <TabsTrigger value="yield" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Прогнози за добив</TabsTrigger>
            </TabsList>

            <TabsContent value="varieties" className="pt-4">
              <div className="h-[300px] flex flex-col">
                <div className="flex-1 flex">
                  {/* Pie chart visualization placeholder */}
                  <div className="w-1/2 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 border-4 border-purple-200 flex items-center justify-center relative shadow-lg">
                      <div className="absolute inset-4 rounded-full overflow-hidden">
                        {data.varieties.map((variety, index) => {
                          const startAngle = data.varieties.slice(0, index).reduce((sum, v) => sum + (v.percentage * 3.6), 0);
                          const endAngle = startAngle + (variety.percentage * 3.6);
                          return (
                            <div
                              key={variety.name}
                              className="absolute inset-0 rounded-full"
                              style={{
                                background: `conic-gradient(from ${startAngle}deg, ${variety.color} 0deg, ${variety.color} ${variety.percentage * 3.6}deg, transparent ${variety.percentage * 3.6}deg)`,
                              }}
                            />
                          );
                        })}
                      </div>
                      <span className="text-sm font-medium z-10 text-purple-800 text-center">
                        Разпределение<br/>на сортовете
                      </span>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="w-1/2 pl-4">
                    <h4 className="text-sm font-medium mb-4 text-purple-800">Легенда</h4>
                    <div className="space-y-3">
                      {data.varieties.map((variety) => (
                        <div key={variety.name} className="flex items-center p-2 bg-white/50 rounded-lg">
                          <div
                            className="w-4 h-4 rounded-full mr-3 shadow-sm"
                            style={{ backgroundColor: variety.color }}
                          />
                          <span className="text-sm font-medium text-purple-900">
                            {variety.name} ({variety.percentage}%)
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-white/50 rounded-lg">
                  <h4 className="text-sm font-medium mb-2 text-purple-800">Обобщение</h4>
                  <p className="text-sm text-purple-700">
                    Основните сортове в лозовите масиви са Мерло и Каберне
                    Совиньон, които заемат над 50% от общата площ. Препоръчва се
                    диверсификация с добавяне на нови сортове за по-добра
                    устойчивост на климатични промени.
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="age" className="pt-4">
              <div className="h-[300px]">
                {/* Bar chart visualization placeholder */}
                <div className="h-[200px] flex items-end justify-between gap-2 mb-4 p-4 bg-white/50 rounded-lg">
                  {data.ageDistribution.map((item, index) => (
                    <div key={item.range} className="flex flex-col items-center">
                      <div
                        className="w-12 bg-gradient-to-t from-indigo-400 to-indigo-600 rounded-t shadow-sm"
                        style={{
                          height: `${(item.count / Math.max(...data.ageDistribution.map((d) => d.count))) * 150}px`,
                        }}
                      />
                      <span className="text-xs mt-2 text-indigo-800 font-medium">{item.range}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-4 bg-white/50 rounded-lg">
                  <h4 className="text-sm font-medium mb-2 text-indigo-800">Обобщение</h4>
                  <p className="text-sm text-indigo-700">
                    Най-голям дял от лозята са на възраст между 5-10 години, което
                    показва добър баланс между зрялост и продуктивност. Препоръчва
                    се планиране на подновяване на най-старите лозя в следващите
                    2-3 години.
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="yield" className="pt-4">
              <div className="h-[300px]">
                {/* Line chart visualization placeholder */}
                <div className="h-[200px] relative mb-4 p-4 bg-white/50 rounded-lg">
                  <div className="absolute inset-4 flex items-end">
                    {data.yieldForecast.map((item, index) => {
                      const maxValue = Math.max(
                        ...data.yieldForecast.map((d) => d.expected),
                      );
                      const expectedHeight = (item.expected / maxValue) * 150;
                      const actualHeight = item.actual
                        ? (item.actual / maxValue) * 150
                        : 0;

                      return (
                        <div
                          key={item.month}
                          className="flex-1 flex flex-col items-center relative"
                        >
                          {index > 0 && (
                            <div
                              className="absolute h-[2px] bg-violet-400 shadow-sm"
                              style={{
                                width: `${100 / data.yieldForecast.length}%`,
                                bottom: `${(data.yieldForecast[index - 1].expected / maxValue) * 150}px`,
                                left: `${(index - 0.5) * (100 / data.yieldForecast.length)}%`,
                              }}
                            />
                          )}
                          <div className="relative w-full">
                            <div
                              className="w-3 h-3 rounded-full bg-violet-500 shadow-md absolute left-1/2 transform -translate-x-1/2"
                              style={{ bottom: `${expectedHeight}px` }}
                            />
                            {item.actual && (
                              <div
                                className="w-3 h-3 rounded-full bg-green-500 shadow-md absolute left-1/2 transform -translate-x-1/2"
                                style={{ bottom: `${actualHeight}px` }}
                              />
                            )}
                          </div>
                          <span className="text-xs mt-2 absolute bottom-[-20px] text-violet-800 font-medium">
                            {item.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-6 mb-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-violet-500 mr-2 shadow-sm" />
                    <span className="text-xs text-violet-800 font-medium">Очакван добив</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2 shadow-sm" />
                    <span className="text-xs text-green-800 font-medium">Реален добив</span>
                  </div>
                </div>

                <div className="mt-2 p-4 bg-white/50 rounded-lg">
                  <h4 className="text-sm font-medium mb-2 text-violet-800">Обобщение</h4>
                  <p className="text-sm text-violet-700">
                    Прогнозите показват пик в ��обива през септември. Текущите
                    данни показват, че реалният добив е близък до прогнозирания, с
                    леко отклонение през юли поради необичайно високите
                    температури.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

// Default mock data
const defaultData = {
  varieties: [
    { name: "Мерло", percentage: 35, color: "#e63946" },
    { name: "Каберне Совиньон", percentage: 25, color: "#1d3557" },
    { name: "Шардоне", percentage: 15, color: "#f1faee" },
    { name: "Совиньон Блан", percentage: 10, color: "#a8dadc" },
    { name: "Сира", percentage: 8, color: "#457b9d" },
    { name: "Други", percentage: 7, color: "#adb5bd" },
  ],
  ageDistribution: [
    { range: "0-3 г.", count: 15 },
    { range: "3-5 г.", count: 22 },
    { range: "5-10 г.", count: 45 },
    { range: "10-15 г.", count: 30 },
    { range: "15-20 г.", count: 18 },
    { range: "20+ г.", count: 10 },
  ],
  yieldForecast: [
    { month: "Юни", expected: 10, actual: 9 },
    { month: "Юли", expected: 25, actual: 22 },
    { month: "Авг", expected: 45, actual: 46 },
    { month: "Септ", expected: 65, actual: 63 },
    { month: "Окт", expected: 40, actual: null },
    { month: "Ноем", expected: 15, actual: null },
  ],
};

export default function AnalyticsPanel({ className = '' }: AnalyticsPanelProps) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AnalyticsPanelContent />
      </ToastProvider>
    </ThemeProvider>
  );
}