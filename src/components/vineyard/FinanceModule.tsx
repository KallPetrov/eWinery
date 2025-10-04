import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, CreditCard, Wallet, ArrowUpRight } from "lucide-react";

interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  description: string;
  date: string;
}

const mockTransactions: Transaction[] = [
  { id: "1", type: "income", category: "Продажба на грозде", amount: 45000, description: "Каберне Совиньон 2023", date: "15.10.2023" },
  { id: "2", type: "expense", category: "Материали", amount: 8500, description: "Торове и препарати", date: "12.10.2023" },
  { id: "3", type: "income", category: "Продажба на вино", amount: 32000, description: "Мерло 2022", date: "10.10.2023" },
  { id: "4", type: "expense", category: "Заплати", amount: 15000, description: "Месечни заплати", date: "01.10.2023" },
];

export default function FinanceModule() {
  const totalIncome = mockTransactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = mockTransactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="bg-slate-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Финанси</h1>
          <p className="text-slate-400 mt-1">Финансов преглед и транзакции</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Приходи</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{totalIncome.toLocaleString()} лв</div>
              <p className="text-xs text-slate-400 mt-1">+12.5% от миналия месец</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Разходи</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{totalExpense.toLocaleString()} лв</div>
              <p className="text-xs text-slate-400 mt-1">-3.2% от миналия месец</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Баланс</CardTitle>
              <Wallet className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{balance.toLocaleString()} лв</div>
              <p className="text-xs text-slate-400 mt-1">Нетна печалба</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Последни транзакции</CardTitle>
            <CardDescription className="text-slate-400">Преглед на финансовата активност</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${transaction.type === "income" ? "bg-green-500/20" : "bg-red-500/20"}`}>
                      {transaction.type === "income" ? 
                        <ArrowUpRight className="h-5 w-5 text-green-500" /> : 
                        <CreditCard className="h-5 w-5 text-red-500" />
                      }
                    </div>
                    <div>
                      <p className="font-medium text-white">{transaction.description}</p>
                      <p className="text-sm text-slate-400">{transaction.category} • {transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${transaction.type === "income" ? "text-green-500" : "text-red-500"}`}>
                      {transaction.type === "income" ? "+" : "-"}{transaction.amount.toLocaleString()} лв
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}