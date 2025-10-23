import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar, TrendingUp } from "lucide-react";

export default function ReportsModule() {
  const reports = [
    { name: "Месечен отчет - Октомври", date: "2024-10-31", type: "Производство", size: "2.4 MB" },
    { name: "Анализ на качеството", date: "2024-10-28", type: "Качество", size: "1.8 MB" },
    { name: "Финансов отчет Q3", date: "2024-09-30", type: "Финанси", size: "3.1 MB" },
    { name: "Инвентаризация", date: "2024-10-15", type: "Склад", size: "1.2 MB" },
  ];

  return (
    <div className="bg-slate-900 min-h-screen p-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Отчети и анализи
            </CardTitle>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Download className="h-4 w-4 mr-2" />
              Генерирай нов отчет
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {reports.map((report, idx) => (
            <div key={idx} className="bg-slate-700 p-4 rounded-lg flex items-center justify-between hover:bg-slate-600 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-slate-600 p-3 rounded-lg">
                  <FileText className="h-6 w-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white font-medium">{report.name}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {report.date}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-600 rounded text-xs">{report.type}</span>
                    <span>{report.size}</span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}