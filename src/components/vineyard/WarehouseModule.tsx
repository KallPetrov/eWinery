import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, TrendingDown, TrendingUp, AlertCircle } from "lucide-react";

export default function WarehouseModule() {
  const inventory = [
    { item: "Бутилки 750ml", quantity: 15000, unit: "бр", status: "normal", change: "+5%" },
    { item: "Тапи корк", quantity: 8500, unit: "бр", status: "low", change: "-12%" },
    { item: "Етикети", quantity: 22000, unit: "бр", status: "normal", change: "+8%" },
    { item: "Картонени кутии", quantity: 1200, unit: "бр", status: "critical", change: "-25%" },
  ];

  return (
    <div className="bg-slate-900 min-h-screen p-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Package className="h-5 w-5" />
            Складово стопанство
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-700 p-4 rounded-lg">
              <p className="text-slate-400 text-sm mb-1">Общо артикули</p>
              <p className="text-3xl font-bold text-white">247</p>
            </div>
            <div className="bg-slate-700 p-4 rounded-lg">
              <p className="text-slate-400 text-sm mb-1">Обща стойност</p>
              <p className="text-3xl font-bold text-white">€45,230</p>
            </div>
          </div>

          <div className="space-y-3">
            {inventory.map((item, idx) => (
              <div key={idx} className="bg-slate-700 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-medium">{item.item}</h3>
                  {item.status === "critical" && (
                    <AlertCircle className="h-5 w-5 text-red-400" />
                  )}
                  {item.status === "low" && (
                    <AlertCircle className="h-5 w-5 text-yellow-400" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">
                    {item.quantity.toLocaleString()} {item.unit}
                  </span>
                  <div className={`flex items-center gap-1 text-sm ${
                    item.change.startsWith("+") ? "text-green-400" : "text-red-400"
                  }`}>
                    {item.change.startsWith("+") ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span>{item.change}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}