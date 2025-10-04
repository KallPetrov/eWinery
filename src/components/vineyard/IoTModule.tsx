import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Thermometer, Droplets, Wind, Activity, AlertTriangle, CheckCircle } from "lucide-react";

interface SensorData {
  id: string;
  name: string;
  type: string;
  value: number;
  unit: string;
  status: "normal" | "warning" | "critical";
  location: string;
  lastUpdate: string;
}

const mockSensors: SensorData[] = [
  { id: "1", name: "Температура Парцел А", type: "temperature", value: 24.5, unit: "°C", status: "normal", location: "Парцел А-1", lastUpdate: "Преди 2 мин" },
  { id: "2", name: "Влажност Парцел А", type: "humidity", value: 68, unit: "%", status: "normal", location: "Парцел А-1", lastUpdate: "Преди 2 мин" },
  { id: "3", name: "Температура Парцел Б", type: "temperature", value: 31.2, unit: "°C", status: "warning", location: "Парцел Б-3", lastUpdate: "Преди 5 мин" },
  { id: "4", name: "Влажност Почва", type: "soil", value: 42, unit: "%", status: "critical", location: "Парцел В-2", lastUpdate: "Преди 1 мин" },
  { id: "5", name: "Скорост на вятъра", type: "wind", value: 12, unit: "km/h", status: "normal", location: "Метео станция", lastUpdate: "Преди 3 мин" },
];

const getIcon = (type: string) => {
  switch (type) {
    case "temperature": return <Thermometer className="h-5 w-5" />;
    case "humidity": return <Droplets className="h-5 w-5" />;
    case "soil": return <Activity className="h-5 w-5" />;
    case "wind": return <Wind className="h-5 w-5" />;
    default: return <Activity className="h-5 w-5" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "normal": return "bg-green-500";
    case "warning": return "bg-yellow-500";
    case "critical": return "bg-red-500";
    default: return "bg-gray-500";
  }
};

export default function IoTModule() {
  return (
    <div className="bg-slate-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">IoT Сензори</h1>
            <p className="text-slate-400 mt-1">Мониторинг в реално време</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="text-sm text-slate-300">3 Нормални</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              <span className="text-sm text-slate-300">1 Предупреждение</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              <span className="text-sm text-slate-300">1 Критично</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockSensors.map((sensor) => (
            <Card key={sensor.id} className="bg-slate-800 border-slate-700">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-700 rounded-lg text-blue-400">
                      {getIcon(sensor.type)}
                    </div>
                    <div>
                      <CardTitle className="text-white text-lg">{sensor.name}</CardTitle>
                      <CardDescription className="text-slate-400">{sensor.location}</CardDescription>
                    </div>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(sensor.status)}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-white">{sensor.value}</span>
                    <span className="text-xl text-slate-400">{sensor.unit}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">{sensor.lastUpdate}</span>
                    <Badge variant={sensor.status === "normal" ? "default" : sensor.status === "warning" ? "secondary" : "destructive"}>
                      {sensor.status === "normal" ? "Нормално" : sensor.status === "warning" ? "Внимание" : "Критично"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}