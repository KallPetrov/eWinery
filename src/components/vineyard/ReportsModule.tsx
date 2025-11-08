import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ExportButton from '@/components/common/ExportButton';
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter, 
  TrendingUp, 
  BarChart3,
  FileSpreadsheet,
  Mail,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const reportTemplates = [
  {
    id: 1,
    name: 'Месечен отчет за производство',
    description: 'Детайлен преглед на производственит�� показатели',
    type: 'production',
    format: ['PDF', 'Excel'],
    frequency: 'Месечен',
    lastGenerated: '15.12.2024',
    status: 'ready'
  },
  {
    id: 2,
    name: 'Финансов отчет',
    description: 'Приходи, разходи и рентабилност',
    type: 'finance',
    format: ['PDF', 'Excel'],
    frequency: 'Месечен',
    lastGenerated: '10.12.2024',
    status: 'ready'
  },
  {
    id: 3,
    name: 'Отчет за качество',
    description: 'Лабораторни анализи и контрол на качеството',
    type: 'quality',
    format: ['PDF'],
    frequency: 'Седмичен',
    lastGenerated: '18.12.2024',
    status: 'ready'
  },
  {
    id: 4,
    name: 'Инвентарен отчет',
    description: 'Наличности и движение на материали',
    type: 'inventory',
    format: ['Excel'],
    frequency: 'Седмичен',
    lastGenerated: '17.12.2024',
    status: 'ready'
  },
  {
    id: 5,
    name: 'Отчет за персонал',
    description: 'Работни часове и производителност',
    type: 'staff',
    format: ['PDF', 'Excel'],
    frequency: 'Месечен',
    lastGenerated: '01.12.2024',
    status: 'pending'
  },
  {
    id: 6,
    name: 'Годишен отчет',
    description: 'Пълен преглед на дейността за годината',
    type: 'annual',
    format: ['PDF'],
    frequency: 'Годишен',
    lastGenerated: '31.12.2023',
    status: 'scheduled'
  }
];

const recentReports = [
  {
    id: 1,
    name: 'Производство_Декември_2024.pdf',
    type: 'production',
    size: '2.4 MB',
    date: '18.12.2024 14:30',
    status: 'completed'
  },
  {
    id: 2,
    name: 'Качество_Седмица_50.pdf',
    type: 'quality',
    size: '1.8 MB',
    date: '18.12.2024 10:15',
    status: 'completed'
  },
  {
    id: 3,
    name: 'Инвентар_17.12.2024.xlsx',
    type: 'inventory',
    size: '856 KB',
    date: '17.12.2024 16:45',
    status: 'completed'
  },
  {
    id: 4,
    name: 'Финанси_Ноември_2024.pdf',
    type: 'finance',
    size: '3.1 MB',
    date: '10.12.2024 09:00',
    status: 'completed'
  }
];

const scheduledReports = [
  {
    id: 1,
    name: 'Седмичен отчет за качество',
    nextRun: '25.12.2024 08:00',
    recipients: ['quality@winery.bg', 'manager@winery.bg'],
    format: 'PDF'
  },
  {
    id: 2,
    name: 'Месечен производствен отчет',
    nextRun: '01.01.2025 00:00',
    recipients: ['production@winery.bg'],
    format: 'PDF + Excel'
  },
  {
    id: 3,
    name: 'Седмичен инвентарен отчет',
    nextRun: '24.12.2024 18:00',
    recipients: ['inventory@winery.bg'],
    format: 'Excel'
  }
];

export default function ReportsModule({ className = '' }: ReportsModuleProps) {
  const [activeTab, setActiveTab] = useState('templates');
  const [selectedReport, setSelectedReport] = useState<number | null>(null);

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      production: 'bg-blue-500/20 text-blue-400 border-blue-500',
      finance: 'bg-green-500/20 text-green-400 border-green-500',
      quality: 'bg-purple-500/20 text-purple-400 border-purple-500',
      inventory: 'bg-orange-500/20 text-orange-400 border-orange-500',
      staff: 'bg-cyan-500/20 text-cyan-400 border-cyan-500',
      annual: 'bg-pink-500/20 text-pink-400 border-pink-500'
    };
    return colors[type] || 'bg-slate-500/20 text-slate-400 border-slate-500';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'scheduled':
        return <Calendar className="w-4 h-4 text-blue-400" />;
      default:
        return <AlertCircle className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Отчети и Анализи</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Генериране и управление на отчети
          </p>
        </div>
        <div className="flex gap-2">
          <ExportButton 
            data={reports}
            filename="reports"
            variant="outline"
          />
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Нов отчет
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Общо отчети</p>
                <p className="text-2xl font-bold text-white">156</p>
              </div>
              <FileText className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Този месец</p>
                <p className="text-2xl font-bold text-white">24</p>
              </div>
              <Calendar className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Планирани</p>
                <p className="text-2xl font-bold text-white">8</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Автоматични</p>
                <p className="text-2xl font-bold text-white">12</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 bg-slate-800">
          <TabsTrigger value="templates">
            <FileText className="w-4 h-4 mr-2" />
            Шаблони
          </TabsTrigger>
          <TabsTrigger value="recent">
            <Clock className="w-4 h-4 mr-2" />
            Последни
          </TabsTrigger>
          <TabsTrigger value="scheduled">
            <Calendar className="w-4 h-4 mr-2" />
            Планирани
          </TabsTrigger>
        </TabsList>

        {/* Templates */}
        <TabsContent value="templates" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reportTemplates.map((template) => (
              <Card 
                key={template.id} 
                className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:border-blue-500 ${
                  selectedReport === template.id ? 'border-blue-500' : ''
                }`}
                onClick={() => setSelectedReport(template.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-white text-lg mb-2">
                        {template.name}
                      </CardTitle>
                      <p className="text-slate-400 text-sm">{template.description}</p>
                    </div>
                    {getStatusIcon(template.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getTypeColor(template.type)}>
                        {template.type}
                      </Badge>
                      <Badge variant="outline" className="text-slate-400">
                        {template.frequency}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Calendar className="w-4 h-4" />
                      Последен: {template.lastGenerated}
                    </div>

                    <div className="flex items-center gap-2">
                      {template.format.map((format) => (
                        <Button 
                          key={format}
                          size="sm" 
                          variant="outline"
                          className="flex-1"
                        >
                          {format === 'PDF' ? (
                            <FileText className="w-4 h-4 mr-2 text-red-400" />
                          ) : (
                            <FileSpreadsheet className="w-4 h-4 mr-2 text-green-400" />
                          )}
                          {format}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Recent Reports */}
        <TabsContent value="recent" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-0">
              <div className="divide-y divide-slate-700">
                {recentReports.map((report) => (
                  <div key={report.id} className="p-4 hover:bg-slate-700/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className={`p-2 rounded-lg ${getTypeColor(report.type)}`}>
                          {report.name.endsWith('.pdf') ? (
                            <FileText className="w-5 h-5" />
                          ) : (
                            <FileSpreadsheet className="w-5 h-5" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-medium">{report.name}</h4>
                          <div className="flex items-center gap-4 text-sm text-slate-400 mt-1">
                            <span>{report.size}</span>
                            <span>{report.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Mail className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Scheduled Reports */}
        <TabsContent value="scheduled" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {scheduledReports.map((report) => (
              <Card key={report.id} className="bg-slate-800 border-slate-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-white font-medium mb-2">{report.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {report.nextRun}
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          {report.recipients.length} получател(и)
                        </div>
                        <Badge variant="outline">{report.format}</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        Редактирай
                      </Button>
                      <Button size="sm" variant="outline">
                        Изпълни сега
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}