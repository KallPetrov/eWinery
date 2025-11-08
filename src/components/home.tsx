import React, { useState } from "react";
import {
  MoonIcon,
  SunIcon,
  MenuIcon,
  UserIcon,
  BellIcon,
  SearchIcon,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import VineyardMap from "./vineyard/VineyardMap";
import AnalyticsPanel from "./vineyard/AnalyticsPanel";
import WeatherWidget from "./vineyard/WeatherWidget";
import QualityControlPanel from "./vineyard/QualityControlPanel";
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ToastProvider } from '@/contexts/ToastContext'

const Home = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    // In a real implementation, this would update the theme in the DOM
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`min-h-screen bg-background ${isDarkTheme ? "dark" : ""}`}>
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${isSidebarOpen ? "w-64" : "w-16"} bg-card transition-all duration-300 border-r border-border h-screen fixed left-0 top-0 z-30`}
        >
          <div className="p-4 flex items-center justify-between">
            {isSidebarOpen ? (
              <h2 className="text-xl font-bold">Винарска Изба</h2>
            ) : (
              <span className="text-xl font-bold mx-auto">ВИ</span>
            )}
            <Button variant="ghost" size="icon" onClick={toggleSidebar}>
              <MenuIcon className="h-5 w-5" />
            </Button>
          </div>
          <Separator />
          <nav className="p-2">
            <ul className="space-y-2">
              {[
                { name: "Дашборд", icon: "grid" },
                { name: "Лозови масиви", icon: "map", active: true },
                { name: "Гроздобер", icon: "calendar" },
                { name: "Производство", icon: "flask" },
                { name: "Складове", icon: "package" },
                { name: "Анализи", icon: "bar-chart" },
                { name: "Настройки", icon: "settings" },
              ].map((item) => (
                <li key={item.name}>
                  <Button
                    variant={item.active ? "secondary" : "ghost"}
                    className={`w-full justify-${isSidebarOpen ? "start" : "center"} ${item.active ? "font-medium" : ""}`}
                  >
                    <span className={`${!isSidebarOpen ? "sr-only" : ""}`}>
                      {item.name}
                    </span>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main
          className={`flex-1 ${isSidebarOpen ? "ml-64" : "ml-16"} transition-all duration-300`}
        >
          {/* Header */}
          <header className="h-16 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between px-4">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold">Лозови масиви</h1>
              <Badge variant="secondary">Модул</Badge>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Търсене..."
                  className="w-64 pl-8 rounded-full bg-background"
                />
              </div>
              <Button variant="ghost" size="icon">
                <BellIcon className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={toggleTheme}>
                {isDarkTheme ? (
                  <SunIcon className="h-5 w-5" />
                ) : (
                  <MoonIcon className="h-5 w-5" />
                )}
              </Button>
              <Separator orientation="vertical" className="h-8" />
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=vineyard" />
                  <AvatarFallback>ВИ</AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">Винар Петров</p>
                  <p className="text-xs text-muted-foreground">Администратор</p>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="p-6">
            <Tabs defaultValue="map" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="map">Карта</TabsTrigger>
                <TabsTrigger value="analytics">Аналитика</TabsTrigger>
                <TabsTrigger value="quality">Качество</TabsTrigger>
              </TabsList>

              <TabsContent value="map" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  <Card className="lg:col-span-3">
                    <CardContent className="p-6">
                      <VineyardMap />
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <WeatherWidget />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2">
                    <CardContent className="p-6">
                      <AnalyticsPanel />
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <WeatherWidget />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="quality" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2">
                    <CardContent className="p-6">
                      <QualityControlPanel />
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <WeatherWidget />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Home />
      </ToastProvider>
    </ThemeProvider>
  )
}