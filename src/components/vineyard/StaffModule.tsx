import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Calendar, Clock, Phone, Mail, MapPin } from "lucide-react";

interface StaffMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  phone: string;
  email: string;
  location: string;
  status: "active" | "on-leave" | "off-duty";
  hoursThisWeek: number;
  tasksCompleted: number;
}

const mockStaff: StaffMember[] = [
  { id: "1", name: "Иван Петров", role: "Лозар", phone: "+359 88 123 4567", email: "ivan@vineyard.bg", location: "Парцел А", status: "active", hoursThisWeek: 38, tasksCompleted: 12 },
  { id: "2", name: "Мария Георгиева", role: "Агроном", phone: "+359 88 234 5678", email: "maria@vineyard.bg", location: "Офис", status: "active", hoursThisWeek: 40, tasksCompleted: 8 },
  { id: "3", name: "Георги Димитров", role: "Лозар", phone: "+359 88 345 6789", email: "georgi@vineyard.bg", location: "Парцел Б", status: "on-leave", hoursThisWeek: 0, tasksCompleted: 0 },
  { id: "4", name: "Елена Иванова", role: "Винар", phone: "+359 88 456 7890", email: "elena@vineyard.bg", location: "Изба", status: "active", hoursThisWeek: 42, tasksCompleted: 15 },
];

export default function StaffModule() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "on-leave": return "bg-yellow-500";
      case "off-duty": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active": return "Активен";
      case "on-leave": return "В отпуск";
      case "off-duty": return "Извън работа";
      default: return status;
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Персонал</h1>
          <p className="text-slate-400 mt-1">Управление на екипа</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Общо служители</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{mockStaff.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Активни</CardTitle>
              <Users className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{mockStaff.filter(s => s.status === "active").length}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Часове тази седмица</CardTitle>
              <Clock className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{mockStaff.reduce((sum, s) => sum + s.hoursThisWeek, 0)}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Завършени задачи</CardTitle>
              <Calendar className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{mockStaff.reduce((sum, s) => sum + s.tasksCompleted, 0)}</div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Списък на персонала</CardTitle>
            <CardDescription className="text-slate-400">Преглед на всички служители</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockStaff.map((staff) => (
                <div key={staff.id} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={staff.avatar} />
                      <AvatarFallback className="bg-slate-600 text-white">{staff.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-white">{staff.name}</h4>
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(staff.status)}`} />
                        <Badge variant="secondary" className="text-xs">{getStatusLabel(staff.status)}</Badge>
                      </div>
                      <p className="text-sm text-slate-400">{staff.role}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {staff.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {staff.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {staff.email}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-400">Тази седмица</div>
                    <div className="text-lg font-bold text-white">{staff.hoursThisWeek}ч</div>
                    <div className="text-xs text-slate-500">{staff.tasksCompleted} задачи</div>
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
