import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Droplets, Thermometer, Wind, Zap, AlertTriangle } from "lucide-react";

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
  { id: "1", name: "Почвена влага - Парцел А", type: "moisture", value: 65, unit: "%", status: "normal", location: "Парцел А", lastUpdate: "преди 5 мин" },
  { id: "2", name: "Температура - Парцел Б", type: "temperature", value: 28, unit: "°C", status: "warning", location: "Парцел Б", lastUpdate: "преди 3 мин" },
  { id: "3", name: "Влажност въздух - Парцел В", type: "humidity", value: 72, unit: "%", status: "normal", location: "Парцел В", lastUpdate: "преди 8 мин" },
  { id: "4", name: "Скорост на вятър - Станция 1", type: "wind", value: 15, unit: "km/h", status: "normal", location: "Централна станция", lastUpdate: "преди 2 мин" },
  { id: "5", name: "Батерия - Сензор 12", type: "battery", value: 25, unit: "%", status: "critical", location: "Парцел Г", lastUpdate: "преди 1 час" },
];

const getSensorIcon = (type: string) => {
  switch (type) {
    case "moisture": return <Droplets className="h-5 w-5" />;
    case "temperature": return <Thermometer className="h-5 w-5" />;
    case "humidity": return <Droplets className="h-5 w-5" />;
    case "wind": return <Wind className="h-5 w-5" />;
    case "battery": return <Zap className="h-5 w-5" />;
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">IoT Мониторинг</h1>
            <p className="text-slate-300 mt-1">Реално време данни от сензори</p>
          </div>
          <Badge variant="outline" className="bg-green-500/20 text-green-300 border-green-500">
            <Activity className="h-4 w-4 mr-1" />
            24 активни сензора
          </Badge>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-slate-800/50 border border-slate-700">
            <TabsTrigger value="all">Всички</TabsTrigger>
            <TabsTrigger value="warnings">Предупреждения</TabsTrigger>
            <TabsTrigger value="critical">Критични</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockSensors.map((sensor) => (
                <Card key={sensor.id} className="bg-slate-800/50 border-slate-700 hover:border-purple-500 transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-purple-500/20 rounded-lg text-purple-300">
                          {getSensorIcon(sensor.type)}
                        </div>
                        <div>
                          <CardTitle className="text-sm text-white">{sensor.name}</CardTitle>
                          <p className="text-xs text-slate-400 mt-1">{sensor.location}</p>
                        </div>
                      </div>
                      <div className={`h-2 w-2 rounded-full ${getStatusColor(sensor.status)}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-white">{sensor.value}</span>
                        <span className="text-slate-400">{sensor.unit}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">{sensor.lastUpdate}</span>
                        {sensor.status !== "normal" && (
                          <Badge variant="outline" className={`${sensor.status === "critical" ? "bg-red-500/20 text-red-300 border-red-500" : "bg-yellow-500/20 text-yellow-300 border-yellow-500"}`}>
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            {sensor.status === "critical" ? "Критично" : "Внимание"}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="warnings" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockSensors.filter(s => s.status === "warning").map((sensor) => (
                <Card key={sensor.id} className="bg-slate-800/50 border-yellow-500/50">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      <CardTitle className="text-white">{sensor.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-white">{sensor.value} {sensor.unit}</p>
                    <p className="text-sm text-slate-400 mt-2">{sensor.location}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="critical" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockSensors.filter(s => s.status === "critical").map((sensor) => (
                <Card key={sensor.id} className="bg-slate-800/50 border-red-500/50">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      <CardTitle className="text-white">{sensor.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-white">{sensor.value} {sensor.unit}</p>
                    <p className="text-sm text-slate-400 mt-2">{sensor.location}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}