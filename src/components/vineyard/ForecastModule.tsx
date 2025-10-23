import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Calendar, AlertTriangle } from "lucide-react";

export default function ForecastModule() {
  const forecasts = [
    { period: "Следващи 7 дни", yield: "12.5 т/ха", confidence: "Висока", trend: "up" },
    { period: "Следващи 14 дни", yield: "11.8 т/ха", confidence: "Средна", trend: "stable" },
    { period: "Края на сезона", yield: "13.2 т/ха", confidence: "Средна", trend: "up" },
  ];

  return (
    <div className="bg-slate-900 min-h-screen p-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Прогнози за добив
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {forecasts.map((forecast, idx) => (
            <div key={idx} className="bg-slate-700 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-slate-300">
                  <Calendar className="h-4 w-4" />
                  <span className="font-medium">{forecast.period}</span>
                </div>
                <span className={`text-sm ${
                  forecast.confidence === "Висока" ? "text-green-400" : "text-yellow-400"
                }`}>
                  {forecast.confidence} увереност
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-white">{forecast.yield}</span>
                <TrendingUp className={`h-5 w-5 ${
                  forecast.trend === "up" ? "text-green-400" : "text-slate-400"
                }`} />
              </div>
            </div>
          ))}
          
          <div className="bg-amber-900/30 border border-amber-700 p-4 rounded-lg flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-200">
              <p className="font-medium mb-1">Препоръка</p>
              <p>Очаква се оптимални условия за беритба в следващите 10-14 дни</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}