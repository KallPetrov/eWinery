import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingCart, Users, TrendingUp } from "lucide-react";

export default function SalesModule() {
  const salesData = [
    { metric: "Общи продажби", value: "€125,430", change: "+12.5%", icon: DollarSign },
    { metric: "Поръчки", value: "342", change: "+8.2%", icon: ShoppingCart },
    { metric: "Клиенти", value: "156", change: "+15.3%", icon: Users },
    { metric: "Средна стойност", value: "€367", change: "+4.1%", icon: TrendingUp },
  ];

  const recentOrders = [
    { id: "ORD-1234", client: "Винарна София", amount: "€2,450", status: "Доставена" },
    { id: "ORD-1235", client: "Ресторант Балкан", amount: "€890", status: "В процес" },
    { id: "ORD-1236", client: "Хотел Родопи", amount: "€1,670", status: "Потвърдена" },
  ];

  return (
    <div className="bg-slate-900 min-h-screen p-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Продажби
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {salesData.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-slate-700 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{item.metric}</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-2xl font-bold text-white">{item.value}</span>
                    <span className="text-sm text-green-400">{item.change}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <h3 className="text-white font-medium mb-3">Последни поръчки</h3>
            <div className="space-y-2">
              {recentOrders.map((order, idx) => (
                <div key={idx} className="bg-slate-700 p-4 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">{order.client}</p>
                    <p className="text-sm text-slate-400">{order.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{order.amount}</p>
                    <span className={`text-xs px-2 py-1 rounded ${
                      order.status === "Доставена" ? "bg-green-900 text-green-300" :
                      order.status === "В процес" ? "bg-blue-900 text-blue-300" :
                      "bg-yellow-900 text-yellow-300"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}