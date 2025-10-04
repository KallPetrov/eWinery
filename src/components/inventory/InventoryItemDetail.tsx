import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Edit, Package, Clock, AlertTriangle, BarChart2, FileText } from 'lucide-react';
import { InventoryItem, InventoryTransaction } from '@/types/inventory';
import { inventoryService } from '@/services/inventoryService';
import { format } from 'date-fns';
import { bg } from 'date-fns/locale';

const InventoryItemDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [item, setItem] = useState<InventoryItem | null>(null);
  const [transactions, setTransactions] = useState<InventoryTransaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const loadItem = async () => {
      if (!id) return;
      
      try {
        setIsLoading(true);
        const itemData = await inventoryService.getItem(id);
        if (itemData) {
          setItem(itemData);
          // Load transactions for this item
          const itemTransactions = await inventoryService.getItemTransactions(id);
          setTransactions(itemTransactions);
        } else {
          // Item not found, redirect to inventory list
          navigate('/inventory', { replace: true });
        }
      } catch (error) {
        console.error('Грешка при зареждане на артикула:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadItem();
  }, [id, navigate]);

  const handleEdit = () => {
    if (item) {
      navigate(`/inventory/${item.id}/edit`);
    }
  };

  const getStatusVariant = (quantity: number, minQuantity: number) => {
    if (quantity === 0) return 'destructive';
    if (quantity <= minQuantity) return 'warning';
    return 'default';
  };

  const getStatusText = (quantity: number, minQuantity: number) => {
    if (quantity === 0) return 'Няма наличност';
    if (quantity <= minQuantity) return 'Ниско количество';
    return 'В наличност';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center p-8">
        <AlertTriangle className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium">Артикулът не е намерен</h3>
        <p className="text-sm text-muted-foreground">
          Артикулът, който търсите, не съществува или е бил премахнат.
        </p>
        <Button className="mt-4" onClick={() => navigate('/inventory')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Назад към списъка
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/inventory')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{item.name}</h1>
            <p className="text-muted-foreground">
              Детайли и история на артикул
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/inventory')}>
            Назад
          </Button>
          <Button onClick={handleEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Редактирай
          </Button>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="details">
            <Package className="h-4 w-4 mr-2" />
            Детайли
          </TabsTrigger>
          <TabsTrigger value="history">
            <Clock className="h-4 w-4 mr-2" />
            История
          </TabsTrigger>
          <TabsTrigger value="analytics">
            <BarChart2 className="h-4 w-4 mr-2" />
            Анализи
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="details" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Основни данни</CardTitle>
                    <CardDescription>
                      Основни информация за артикула
                    </CardDescription>
                  </div>
                  <Badge variant={getStatusVariant(item.quantity, item.minQuantity)}>
                    {getStatusText(item.quantity, item.minQuantity)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Категория</p>
                    <p>{item.type}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Сортове</p>
                    <p>{item.variety || '-'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Наличност</p>
                    <p>{item.quantity} {item.unit}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Минимално ниво</p>
                    <p>{item.minQuantity} {item.unit}</p>
                  </div>
                  {item.purchasePrice && (
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Покупна цена</p>
                      <p>{item.purchasePrice.toFixed(2)} лв. / {item.unit}</p>
                    </div>
                  )}
                  {item.sellingPrice && (
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Продажна цена</p>
                      <p>{item.sellingPrice.toFixed(2)} лв. / {item.unit}</p>
                    </div>
                  )}
                </div>
                
                {(item.location || item.barcode) && (
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    {item.location && (
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Локация</p>
                        <p>{item.location}</p>
                      </div>
                    )}
                    {item.barcode && (
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Баркод</p>
                        <p>{item.barcode}</p>
                      </div>
                    )}
                  </div>
                )}
                
                {item.notes && (
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Бележки</p>
                    <p className="whitespace-pre-line">{item.notes}</p>
                  </div>
                )}
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">
                <p>Създаден на {format(new Date(item.createdAt), 'dd.MM.yyyy HH:mm', { locale: bg })} • 
                   Последно обновен на {format(new Date(item.updatedAt), 'dd.MM.yyyy HH:mm', { locale: bg })}</p>
              </CardFooter>
            </Card>
            
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Бърз преглед</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Обща стойност</p>
                      <p className="text-2xl font-bold">
                        {((item.purchasePrice || 0) * item.quantity).toFixed(2)} лв.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  
                  <div className="pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Наличност</span>
                      <span className="font-medium">{item.quantity} {item.unit}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          item.quantity === 0 
                            ? 'bg-destructive' 
                            : item.quantity <= item.minQuantity 
                              ? 'bg-warning' 
                              : 'bg-primary'
                        }`}
                        style={{
                          width: `${Math.min(100, (item.quantity / (item.minQuantity * 2)) * 100)}%`
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0 {item.unit}</span>
                      <span>Цел: {item.minQuantity} {item.unit}</span>
                      <span>{item.minQuantity * 2} {item.unit}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {item.expiryDate && (
                <Card>
                  <CardHeader>
                    <CardTitle>Срок на годност</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold">
                          {format(new Date(item.expiryDate), 'dd MMM yyyy', { locale: bg })}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Оставащи дни: {Math.ceil((new Date(item.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-warning/10">
                        <AlertTriangle className="h-6 w-6 text-warning" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>История на движенията</CardTitle>
              <CardDescription>
                Пълен списък на всички движения по артикула
              </CardDescription>
            </CardHeader>
            <CardContent>
              {transactions.length > 0 ? (
                <div className="border rounded-md">
                  <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/50">
                    <div className="col-span-2 font-medium">Дата</div>
                    <div className="col-span-2 font-medium">Тип</div>
                    <div className="col-span-2 font-medium text-right">Количество</div>
                    <div className="col-span-4 font-medium">Референция</div>
                    <div className="col-span-2 font-medium">Потребител</div>
                  </div>
                  <div className="divide-y">
                    {transactions.map((tx) => (
                      <div key={tx.id} className="grid grid-cols-12 gap-4 p-4 items-center">
                        <div className="col-span-2 text-sm">
                          {format(new Date(tx.date), 'dd.MM.yyyy HH:mm', { locale: bg })}
                        </div>
                        <div className="col-span-2">
                          <Badge 
                            variant={
                              tx.type === 'in' || tx.type === 'production' 
                                ? 'default' 
                                : tx.type === 'out' 
                                  ? 'outline' 
                                  : 'secondary'
                            }
                          >
                            {tx.type === 'in' ? 'Входящ' : 
                             tx.type === 'out' ? 'Изходящ' : 
                             tx.type === 'production' ? 'Производство' : 
                             tx.type === 'adjustment' ? 'Корекция' : 'Друго'}
                          </Badge>
                        </div>
                        <div className={`col-span-2 text-right font-medium ${
                          tx.type === 'in' || tx.type === 'production' 
                            ? 'text-green-600' 
                            : tx.type === 'out' || tx.type === 'loss' 
                              ? 'text-red-600' 
                              : ''
                        }`}>
                          {tx.type === 'in' || tx.type === 'production' ? '+' : tx.type === 'adjustment' ? '=' : '-'}
                          {tx.quantity} {item.unit}
                        </div>
                        <div className="col-span-4 text-sm text-muted-foreground">
                          {tx.reference || 'Няма референция'}
                        </div>
                        <div className="col-span-2 text-sm">
                          {tx.userId || 'Система'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium">Няма налична история</h3>
                  <p className="text-sm text-muted-foreground">
                    Все още няма регистрирани движения по този артикул.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Анализи и тенденции</CardTitle>
              <CardDescription>
                Графики и анализ на потреблението и наличностите
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] flex items-center justify-center bg-muted/50 rounded-md">
                <div className="text-center p-8">
                  <BarChart2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium">Аналитични данни</h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Тази секция ще бъде достъпна скоро. Тук ще можете да разглеждате детайлни анализи 
                    и тенденции за използването на този артикул.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InventoryItemDetail;
