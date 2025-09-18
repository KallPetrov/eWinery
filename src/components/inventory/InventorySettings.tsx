import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Save, AlertCircle, Bell, Package, Users, FileText } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

// Mock data - in a real app, this would come from an API
const mockSettings = {
  general: {
    enableBarcodes: true,
    defaultUnit: 'бр.',
    lowStockThreshold: 10,
    expiryWarningDays: 30,
  },
  notifications: {
    email: 'admin@example.com',
    lowStock: true,
    expiryAlerts: true,
    orderReminders: true,
    weeklySummary: true,
  },
  categories: [
    { id: 'wine', name: 'Вино', description: 'Готови вина' },
    { id: 'bottle', name: 'Бутилки', description: 'Празни бутилки' },
    { id: 'cork', name: 'Капсули', description: 'Капсули за бутилки' },
    { id: 'label', name: 'Етикети', description: 'Етикети за бутилки' },
    { id: 'equipment', name: 'Оборудване', description: 'Винопроизводствено оборудване' },
    { id: 'other', name: 'Други', description: 'Други материали' },
  ],
  units: [
    { id: 'pcs', name: 'бр.', description: 'Броя' },
    { id: 'l', name: 'л', description: 'Литри' },
    { id: 'kg', name: 'кг', description: 'Килограми' },
    { id: 'g', name: 'гр', description: 'Грамове' },
    { id: 'ml', name: 'мл', description: 'Милилитри' },
  ],
};

const InventorySettings: React.FC = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState(mockSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });
  const [newUnit, setNewUnit] = useState({ name: '', description: '' });

  const handleSave = async () => {
    try {
      setIsSaving(true);
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: 'Настройките са запазени',
        description: 'Всички промени бяха успешно запазени.',
      });
    } catch (error) {
      toast({
        title: 'Грешка',
        description: 'Възникна грешка при запазване на настройките.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.name.trim()) return;
    
    const category = {
      id: newCategory.name.toLowerCase().replace(/\s+/g, '-'),
      name: newCategory.name.trim(),
      description: newCategory.description.trim(),
    };
    
    setSettings(prev => ({
      ...prev,
      categories: [...prev.categories, category],
    }));
    
    setNewCategory({ name: '', description: '' });
    
    toast({
      title: 'Категорията е добавена',
      description: `Категорията "${category.name}" беше успешно добавена.`,
    });
  };

  const handleAddUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUnit.name.trim()) return;
    
    const unit = {
      id: newUnit.name.toLowerCase().replace(/\s+/g, '-'),
      name: newUnit.name.trim(),
      description: newUnit.description.trim(),
    };
    
    setSettings(prev => ({
      ...prev,
      units: [...prev.units, unit],
    }));
    
    setNewUnit({ name: '', description: '' });
    
    toast({
      title: 'Мерната единица е добавена',
      description: `Мерната единица "${unit.name}" беше успешно добавена.`,
    });
  };

  const handleDeleteCategory = (id: string) => {
    // Don't allow deleting default categories
    if (['wine', 'bottle', 'cork', 'label', 'equipment', 'other'].includes(id)) {
      toast({
        title: 'Грешка',
        description: 'Тази категория не може да бъде изтрита.',
        variant: 'destructive',
      });
      return;
    }
    
    setSettings(prev => ({
      ...prev,
      categories: prev.categories.filter(cat => cat.id !== id),
    }));
    
    toast({
      title: 'Категорията е изтрита',
      description: 'Категорията беше успешно премахната.',
    });
  };

  const handleDeleteUnit = (id: string) => {
    // Don't allow deleting default units
    if (['pcs', 'l', 'kg', 'g', 'ml'].includes(id)) {
      toast({
        title: 'Грешка',
        description: 'Тази мерна единица не може да бъде изтрита.',
        variant: 'destructive',
      });
      return;
    }
    
    setSettings(prev => ({
      ...prev,
      units: prev.units.filter(unit => unit.id !== id),
    }));
    
    toast({
      title: 'Мерната единица е изтрита',
      description: 'Мерната единица беше успешно премахната.',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Настройки на инвентара</h2>
          <p className="text-muted-foreground">
            Управление на настройките и конфигурациите на инвентарната система
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Запазване...' : 'Запази промените'}
          <Save className="ml-2 h-4 w-4" />
        </Button>
      </div>
      
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">
            <Package className="h-4 w-4 mr-2" />
            Основни
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4 mr-2" />
            Известия
          </TabsTrigger>
          <TabsTrigger value="categories">
            <FileText className="h-4 w-4 mr-2" />
            Категории
          </TabsTrigger>
          <TabsTrigger value="units">
            <FileText className="h-4 w-4 mr-2" />
            Мерни единици
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="general" className="pt-6">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Основни настройки</CardTitle>
                <CardDescription>
                  Основни настройки на инвентарната система
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between space-x-4">
                  <div className="space-y-1">
                    <Label htmlFor="enable-barcodes">Активиране на баркодове</Label>
                    <p className="text-sm text-muted-foreground">
                      Позволява сканиране и генериране на баркодове за артикули
                    </p>
                  </div>
                  <Switch 
                    id="enable-barcodes" 
                    checked={settings.general.enableBarcodes}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({
                        ...prev,
                        general: { ...prev.general, enableBarcodes: checked }
                      }))
                    }
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="default-unit">Основна мерна единица</Label>
                  <Select
                    value={settings.general.defaultUnit}
                    onValueChange={(value) => 
                      setSettings(prev => ({
                        ...prev,
                        general: { ...prev.general, defaultUnit: value }
                      }))
                    }
                  >
                    <SelectTrigger id="default-unit" className="w-[180px]">
                      <SelectValue placeholder="Изберете мерна единица" />
                    </SelectTrigger>
                    <SelectContent>
                      {settings.units.map(unit => (
                        <SelectItem key={unit.id} value={unit.name}>
                          {unit.name} ({unit.description})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="low-stock-threshold">Праг за ниски наличности</Label>
                  <div className="flex items-center space-x-2">
                    <Input 
                      id="low-stock-threshold"
                      type="number" 
                      min="1"
                      value={settings.general.lowStockThreshold}
                      onChange={(e) => 
                        setSettings(prev => ({
                          ...prev,
                          general: { 
                            ...prev.general, 
                            lowStockThreshold: parseInt(e.target.value) || 0 
                          }
                        }))
                      }
                      className="w-24"
                    />
                    <span className="text-sm text-muted-foreground">
                      броя (по подразбиране)
                    </span>
                  </div>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="expiry-warning-days">Предупреждение за изтичащ срок</Label>
                  <div className="flex items-center space-x-2">
                    <Input 
                      id="expiry-warning-days"
                      type="number" 
                      min="1"
                      max="365"
                      value={settings.general.expiryWarningDays}
                      onChange={(e) => 
                        setSettings(prev => ({
                          ...prev,
                          general: { 
                            ...prev.general, 
                            expiryWarningDays: parseInt(e.target.value) || 30 
                          }
                        }))
                      }
                      className="w-24"
                    />
                    <span className="text-sm text-muted-foreground">
                      дни преди изтичане на срока
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="notifications" className="pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Настройки за известия</CardTitle>
              <CardDescription>
                Конфигуриране на известията за инвентара
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="notification-email">Имейл за известия</Label>
                <Input 
                  id="notification-email"
                  type="email" 
                  value={settings.notifications.email}
                  onChange={(e) => 
                    setSettings(prev => ({
                      ...prev,
                      notifications: { 
                        ...prev.notifications, 
                        email: e.target.value 
                      }
                    }))
                  }
                  className="max-w-md"
                />
              </div>
              
              <div className="space-y-4">
                <h4 className="text-sm font-medium">Известия по имейл</h4>
                
                <div className="flex items-center justify-between space-x-4">
                  <div className="space-y-1">
                    <Label htmlFor="notify-low-stock">Ниски наличности</Label>
                    <p className="text-sm text-muted-foreground">
                      Изпращай известие, когато наличностите са под минималното ниво
                    </p>
                  </div>
                  <Switch 
                    id="notify-low-stock" 
                    checked={settings.notifications.lowStock}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, lowStock: checked }
                      }))
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between space-x-4">
                  <div className="space-y-1">
                    <Label htmlFor="notify-expiry">Изтичащи срокове</Label>
                    <p className="text-sm text-muted-foreground">
                      Изпращай известие при приближаващ се срок на годност
                    </p>
                  </div>
                  <Switch 
                    id="notify-expiry" 
                    checked={settings.notifications.expiryAlerts}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, expiryAlerts: checked }
                      }))
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between space-x-4">
                  <div className="space-y-1">
                    <Label htmlFor="notify-orders">Напомняния за поръчки</Label>
                    <p className="text-sm text-muted-foreground">
                      Изпращай напомняния за предстоящи поръчки
                    </p>
                  </div>
                  <Switch 
                    id="notify-orders" 
                    checked={settings.notifications.orderReminders}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, orderReminders: checked }
                      }))
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between space-x-4">
                  <div className="space-y-1">
                    <Label htmlFor="weekly-summary">Седмичен отчет</Label>
                    <p className="text-sm text-muted-foreground">
                      Изпращай седмичен отчет за състоянието на наличностите
                    </p>
                  </div>
                  <Switch 
                    id="weekly-summary" 
                    checked={settings.notifications.weeklySummary}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, weeklySummary: checked }
                      }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="categories" className="pt-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Категории артикули</CardTitle>
                <CardDescription>
                  Управление на категориите за класифициране на артикулите
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <form onSubmit={handleAddCategory} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="category-name">Име на категория</Label>
                      <Input 
                        id="category-name" 
                        placeholder="Например: Червени вина" 
                        value={newCategory.name}
                        onChange={(e) => setNewCategory(prev => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category-description">Описание</Label>
                      <Input 
                        id="category-description" 
                        placeholder="Кратко описание на категорията"
                        value={newCategory.description}
                        onChange={(e) => setNewCategory(prev => ({ ...prev, description: e.target.value }))}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button type="submit" className="w-full md:w-auto">
                        Добави категория
                      </Button>
                    </div>
                  </form>
                  
                  <div className="border rounded-md mt-6">
                    <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/50">
                      <div className="col-span-5 font-medium">Име</div>
                      <div className="col-span-5 font-medium">Описание</div>
                      <div className="col-span-2 font-medium">Действия</div>
                    </div>
                    <div className="divide-y">
                      {settings.categories.map((category) => (
                        <div key={category.id} className="grid grid-cols-12 gap-4 p-4 items-center">
                          <div className="col-span-5 font-medium">{category.name}</div>
                          <div className="col-span-5 text-sm text-muted-foreground">
                            {category.description}
                          </div>
                          <div className="col-span-2 flex justify-end">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => handleDeleteCategory(category.id)}
                              disabled={['wine', 'bottle', 'cork', 'label', 'equipment', 'other'].includes(category.id)}
                            >
                              Изтрий
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="units" className="pt-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Мерни единици</CardTitle>
                <CardDescription>
                  Управление на мерните единици за артикулите
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <form onSubmit={handleAddUnit} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="unit-name">Символ на мерна единица</Label>
                      <Input 
                        id="unit-name" 
                        placeholder="Например: кг" 
                        value={newUnit.name}
                        onChange={(e) => setNewUnit(prev => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unit-description">Описание</Label>
                      <Input 
                        id="unit-description" 
                        placeholder="Например: Килограми"
                        value={newUnit.description}
                        onChange={(e) => setNewUnit(prev => ({ ...prev, description: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="flex items-end">
                      <Button type="submit" className="w-full md:w-auto">
                        Добави мерна единица
                      </Button>
                    </div>
                  </form>
                  
                  <div className="border rounded-md mt-6">
                    <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/50">
                      <div className="col-span-2 font-medium">Символ</div>
                      <div className="col-span-8 font-medium">Описание</div>
                      <div className="col-span-2 font-medium">Действия</div>
                    </div>
                    <div className="divide-y">
                      {settings.units.map((unit) => (
                        <div key={unit.id} className="grid grid-cols-12 gap-4 p-4 items-center">
                          <div className="col-span-2 font-mono font-medium">{unit.name}</div>
                          <div className="col-span-8 text-sm text-muted-foreground">
                            {unit.description}
                          </div>
                          <div className="col-span-2 flex justify-end">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => handleDeleteUnit(unit.id)}
                              disabled={['pcs', 'l', 'kg', 'g', 'ml'].includes(unit.id)}
                            >
                              Изтрий
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Запазване...' : 'Запази промените'}
          <Save className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default InventorySettings;
