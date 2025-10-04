import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Beaker, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";

interface LabTest {
  id: string;
  sampleId: string;
  parcel: string;
  testType: string;
  date: string;
  status: "pending" | "in-progress" | "completed";
  results?: {
    sugar: number;
    acidity: number;
    ph: number;
    alcohol?: number;
  };
}

const mockTests: LabTest[] = [
  {
    id: "1",
    sampleId: "S-2023-001",
    parcel: "Парцел А-1",
    testType: "Анализ на зрялост",
    date: "15.10.2023",
    status: "completed",
    results: { sugar: 22.5, acidity: 6.8, ph: 3.4 }
  },
  {
    id: "2",
    sampleId: "S-2023-002",
    parcel: "Парцел Б-3",
    testType: "Винен анализ",
    date: "14.10.2023",
    status: "completed",
    results: { sugar: 2.1, acidity: 5.5, ph: 3.6, alcohol: 13.5 }
  },
  {
    id: "3",
    sampleId: "S-2023-003",
    parcel: "Парцел В-2",
    testType: "Анализ на зрялост",
    date: "16.10.2023",
    status: "in-progress"
  },
  {
    id: "4",
    sampleId: "S-2023-004",
    parcel: "Парцел А-2",
    testType: "Микробиологичен анализ",
    date: "16.10.2023",
    status: "pending"
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    case "in-progress": return <AlertCircle className="h-4 w-4 text-yellow-500" />;
    case "pending": return <AlertCircle className="h-4 w-4 text-slate-400" />;
    default: return null;
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "completed": return "Завършен";
    case "in-progress": return "В процес";
    case "pending": return "Чакащ";
    default: return "Неизвестен";
  }
};

export default function QualityLabModule() {
  return (
    <div className="bg-slate-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Лаборатория за качество</h1>
          <p className="text-slate-400 mt-1">Анализи и тестове</p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="all">Всички</TabsTrigger>
            <TabsTrigger value="completed">Завършени</TabsTrigger>
            <TabsTrigger value="in-progress">В процес</TabsTrigger>
            <TabsTrigger value="pending">Чакащи</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-6">
            {mockTests.map((test) => (
              <Card key={test.id} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-700 rounded-lg">
                        <Beaker className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <CardTitle className="text-white">{test.sampleId}</CardTitle>
                        <CardDescription className="text-slate-400">
                          {test.parcel} • {test.testType}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(test.status)}
                      <Badge variant={test.status === "completed" ? "default" : "secondary"}>
                        {getStatusText(test.status)}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                {test.results && (
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-slate-700/50 p-3 rounded-lg">
                        <p className="text-xs text-slate-400 mb-1">Захар</p>
                        <p className="text-lg font-bold text-white">{test.results.sugar}%</p>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded-lg">
                        <p className="text-xs text-slate-400 mb-1">Киселинност</p>
                        <p className="text-lg font-bold text-white">{test.results.acidity} g/L</p>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded-lg">
                        <p className="text-xs text-slate-400 mb-1">pH</p>
                        <p className="text-lg font-bold text-white">{test.results.ph}</p>
                      </div>
                      {test.results.alcohol && (
                        <div className="bg-slate-700/50 p-3 rounded-lg">
                          <p className="text-xs text-slate-400 mb-1">Алкохол</p>
                          <p className="text-lg font-bold text-white">{test.results.alcohol}%</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4 mt-6">
            {mockTests.filter(t => t.status === "completed").map((test) => (
              <Card key={test.id} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">{test.sampleId}</CardTitle>
                  <CardDescription className="text-slate-400">{test.parcel}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="in-progress" className="space-y-4 mt-6">
            {mockTests.filter(t => t.status === "in-progress").map((test) => (
              <Card key={test.id} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">{test.sampleId}</CardTitle>
                  <CardDescription className="text-slate-400">{test.parcel}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="pending" className="space-y-4 mt-6">
            {mockTests.filter(t => t.status === "pending").map((test) => (
              <Card key={test.id} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">{test.sampleId}</CardTitle>
                  <CardDescription className="text-slate-400">{test.parcel}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}