import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { bg } from 'date-fns/locale';
import { CalendarIcon, Loader2, Save, X, AlertCircle, Plus, Minus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { useToast } from '@/components/ui/use-toast';
import { InventoryItem, InventoryItemType } from '@/types/inventory';
import { inventoryService } from '@/services/inventoryService';

// Form validation schema
const formSchema = z.object({
  name: z.string().min(1, 'Името е задължително'),
  type: z.enum(['wine', 'bottle', 'cork', 'label', 'equipment', 'other']),
  variety: z.string().optional(),
  quantity: z.number().min(0, 'Количеството не може да бъде отрицателно'),
  minQuantity: z.number().min(0, 'Минималното количество не може да бъде отрицателно'),
  unit: z.string().min(1, 'Мерната единица е задължителна'),
  purchasePrice: z.number().min(0, 'Цената не може да бъде отрицателна').optional(),
  sellingPrice: z.number().min(0, 'Цената не може да бъде отрицателна').optional(),
  location: z.string().optional(),
  barcode: z.string().optional(),
  notes: z.string().optional(),
  hasExpiryDate: z.boolean().default(false),
  expiryDate: z.date().optional(),
});

type FormValues = z.infer<typeof formSchema>;

// Default values for the form
const defaultValues: Partial<FormValues> = {
  type: 'wine',
  quantity: 0,
  minQuantity: 10,
  unit: 'бр.',
  purchasePrice: 0,
  sellingPrice: 0,
  hasExpiryDate: false,
};

// Available item types with labels
const itemTypes: { value: InventoryItemType; label: string }[] = [
  { value: 'wine', label: 'Вино' },
  { value: 'bottle', label: 'Бутилка' },
  { value: 'cork', label: 'Капсула' },
  { value: 'label', label: 'Етикет' },
  { value: 'equipment', label: 'Оборудване' },
  { value: 'other', label: 'Друго' },
];

// Available units
const units = [
  { id: 'pcs', name: 'бр.', description: 'Брой' },
  { id: 'l', name: 'л', description: 'Литри' },
  { id: 'ml', name: 'мл', description: 'Милилитри' },
  { id: 'kg', name: 'кг', description: 'Килограми' },
  { id: 'g', name: 'гр', description: 'Грамове' },
  { id: 'box', name: 'кутия', description: 'Кутия' },
  { id: 'pack', name: 'пакет', description: 'Пакет' },
];

interface InventoryItemFormProps {
  isEditing?: boolean;
}

const InventoryItemForm: React.FC<InventoryItemFormProps> = ({ isEditing = false }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [item, setItem] = useState<InventoryItem | null>(null);

  // Initialize form with react-hook-form
  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const hasExpiryDate = watch('hasExpiryDate');
  const quantity = watch('quantity') || 0;
  const minQuantity = watch('minQuantity') || 0;

  // Load item data when in edit mode
  useEffect(() => {
    const loadItem = async () => {
      if (!isEditing || !id) return;

      try {
        setIsLoading(true);
        const itemData = await inventoryService.getItem(id);
        
        if (itemData) {
          setItem(itemData);
          
          // Set form values from the loaded item
          reset({
            name: itemData.name,
            type: itemData.type as any,
            variety: itemData.variety || '',
            quantity: itemData.quantity,
            minQuantity: itemData.minQuantity,
            unit: itemData.unit,
            purchasePrice: itemData.purchasePrice,
            sellingPrice: itemData.sellingPrice,
            location: itemData.location || '',
            barcode: itemData.barcode || '',
            notes: itemData.notes || '',
            hasExpiryDate: !!itemData.expiryDate,
            expiryDate: itemData.expiryDate ? new Date(itemData.expiryDate) : undefined,
          });
        } else {
          toast({
            title: 'Грешка',
            description: 'Артикулът не беше намерен.',
            variant: 'destructive',
          });
          navigate('/inventory');
        }
      } catch (error) {
        console.error('Грешка при зареждане на артикула:', error);
        toast({
          title: 'Грешка',
          description: 'Възникна грешка при зареждането на артикула.',
          variant: 'destructive',
        });
        navigate('/inventory');
      } finally {
        setIsLoading(false);
      }
    };

    loadItem();
  }, [id, isEditing, navigate, reset, toast]);

  // Handle form submission
  const onSubmit = async (data: FormValues) => {
    try {
      setIsSubmitting(true);
      
      const itemData = {
        name: data.name,
        type: data.type,
        variety: data.variety || undefined,
        quantity: data.quantity,
        minQuantity: data.minQuantity,
        unit: data.unit,
        purchasePrice: data.purchasePrice,
        sellingPrice: data.sellingPrice,
        location: data.location || undefined,
        barcode: data.barcode || undefined,
        notes: data.notes || undefined,
        expiryDate: data.hasExpiryDate && data.expiryDate ? data.expiryDate.toISOString() : undefined,
      };

      if (isEditing && id) {
        // Update existing item
        await inventoryService.updateItem(id, itemData);
        
        toast({
          title: 'Успешно обновяване',
          description: 'Артикулът беше успешно обновен.',
        });
        
        // Redirect to the item details page
        navigate(`/inventory/${id}`);
      } else {
        // Create new item
        const newItem = await inventoryService.createItem({
          ...itemData,
          status: 'active',
        });
        
        toast({
          title: 'Успешно създаване',
          description: 'Артикулът беше успешно създаден.',
        });
        
        // Redirect to the new item's details page
        navigate(`/inventory/${newItem.id}`);
      }
    } catch (error) {
      console.error('Грешка при запазване на артикула:', error);
      toast({
        title: 'Грешка',
        description: 'Възникна грешка при запазването на артикула.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle increment/decrement quantity
  const adjustQuantity = (amount: number, field: 'quantity' | 'minQuantity') => {
    const currentValue = watch(field) || 0;
    const newValue = Math.max(0, currentValue + amount);
    setValue(field, newValue, { shouldValidate: true });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isEditing ? 'Редактиране на артикул' : 'Нов артикул'}
          </h1>
          <p className="text-muted-foreground">
            {isEditing 
              ? 'Променете детайлите на артикула по-долу.'
              : 'Попълнете информацията за новия артикул.'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/inventory')} disabled={isSubmitting}>
            <X className="mr-2 h-4 w-4" />
            Отказ
          </Button>
          <Button onClick={handleSubmit(onSubmit)} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Запазване...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Запази
              </>
            )}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Left column */}
          <div className="space-y-6 md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Основни данни</CardTitle>
                <CardDescription>
                  Основна информация за артикула
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Име на артикула *</Label>
                    <Input 
                      id="name" 
                      placeholder="Например: Каберне Совиньон 2022" 
                      {...register('name')}
                      error={!!errors.name}
                    />
                    {errors.name && (
                      <p className="text-sm font-medium text-destructive">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="type">Тип артикул *</Label>
                    <Controller
                      name="type"
                      control={control}
                      render={({ field }) => (
                        <Select 
                          value={field.value} 
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id="type">
                            <SelectValue placeholder="Изберете тип" />
                          </SelectTrigger>
                          <SelectContent>
                            {itemTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.type && (
                      <p className="text-sm font-medium text-destructive">
                        {errors.type.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="variety">Сорт (по избор)</Label>
                    <Input 
                      id="variety" 
                      placeholder="Например: Каберне Совиньон"
                      {...register('variety')}
                    />
                    {errors.variety && (
                      <p className="text-sm font-medium text-destructive">
                        {errors.variety.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="barcode">Баркод (по избор)</Label>
                    <Input 
                      id="barcode" 
                      placeholder="Сканирайте или въведете ръчно"
                      {...register('barcode')}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="notes">Бележки (по избор)</Label>
                  <Textarea 
                    id="notes" 
                    placeholder="Допълнителна информация за артикула..."
                    className="min-h-[100px]"
                    {...register('notes')}
                  />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Наличности</CardTitle>
                <CardDescription>
                  Управление на наличностите и прагове за предупреждение
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Налично количество *</Label>
                    <div className="flex items-center gap-2">
                      <Button 
                        type="button"
                        variant="outline" 
                        size="icon" 
                        onClick={() => adjustQuantity(-1, 'quantity')}
                        disabled={quantity <= 0}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <div className="flex-1">
                        <Input 
                          id="quantity" 
                          type="number" 
                          min="0"
                          {...register('quantity', { valueAsNumber: true })}
                          error={!!errors.quantity}
                        />
                      </div>
                      <Button 
                        type="button"
                        variant="outline" 
                        size="icon"
                        onClick={() => adjustQuantity(1, 'quantity')}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    {errors.quantity && (
                      <p className="text-sm font-medium text-destructive">
                        {errors.quantity.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="minQuantity">Минимално количество *</Label>
                    <div className="flex items-center gap-2">
                      <Button 
                        type="button"
                        variant="outline" 
                        size="icon" 
                        onClick={() => adjustQuantity(-1, 'minQuantity')}
                        disabled={minQuantity <= 0}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <div className="flex-1">
                        <Input 
                          id="minQuantity" 
                          type="number" 
                          min="0"
                          {...register('minQuantity', { valueAsNumber: true })}
                          error={!!errors.minQuantity}
                        />
                      </div>
                      <Button 
                        type="button"
                        variant="outline" 
                        size="icon"
                        onClick={() => adjustQuantity(1, 'minQuantity')}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    {errors.minQuantity && (
                      <p className="text-sm font-medium text-destructive">
                        {errors.minQuantity.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="unit">Мерна единица *</Label>
                    <Controller
                      name="unit"
                      control={control}
                      render={({ field }) => (
                        <Select 
                          value={field.value} 
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id="unit">
                            <SelectValue placeholder="Изберете мерна единица" />
                          </SelectTrigger>
                          <SelectContent>
                            {units.map((unit) => (
                              <SelectItem key={unit.id} value={unit.name}>
                                {unit.name} ({unit.description})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.unit && (
                      <p className="text-sm font-medium text-destructive">
                        {errors.unit.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location">Локация (по избор)</Label>
                    <Input 
                      id="location" 
                      placeholder="Например: Склад 1, Рафт А"
                      {...register('location')}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Right column */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Цени</CardTitle>
                <CardDescription>
                  Покупна и продажна цена (по избор)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="purchasePrice">Покупна цена ({watch('unit') || 'бр.'})</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-muted-foreground">лв.</span>
                    <Input 
                      id="purchasePrice" 
                      type="number" 
                      min="0" 
                      step="0.01"
                      className="pl-10"
                      {...register('purchasePrice', { valueAsNumber: true })}
                      error={!!errors.purchasePrice}
                    />
                  </div>
                  {errors.purchasePrice && (
                    <p className="text-sm font-medium text-destructive">
                      {errors.purchasePrice.message}
                    </p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="sellingPrice">Продажна цена ({watch('unit') || 'бр.'})</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-muted-foreground">лв.</span>
                    <Input 
                      id="sellingPrice" 
                      type="number" 
                      min="0" 
                      step="0.01"
                      className="pl-10"
                      {...register('sellingPrice', { valueAsNumber: true })}
                      error={!!errors.sellingPrice}
                    />
                  </div>
                  {errors.sellingPrice && (
                    <p className="text-sm font-medium text-destructive">
                      {errors.sellingPrice.message}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Срок на годност</CardTitle>
                    <CardDescription>
                      Задаване на срок на годност (по избор)
                    </CardDescription>
                  </div>
                  <Controller
                    name="hasExpiryDate"
                    control={control}
                    render={({ field }) => (
                      <div className="flex items-center space-x-2">
                        <Label htmlFor="hasExpiryDate">Активирай</Label>
                        <Switch 
                          id="hasExpiryDate" 
                          checked={field.value} 
                          onCheckedChange={field.onChange} 
                        />
                      </div>
                    )}
                  />
                </div>
              </CardHeader>
              {hasExpiryDate && (
                <CardContent>
                  <Controller
                    name="expiryDate"
                    control={control}
                    render={({ field }) => (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? (
                              format(field.value, "PPP", { locale: bg })
                            ) : (
                              <span>Изберете дата</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            initialFocus
                            locale={bg}
                            disabled={(date) => date < new Date()}
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  />
                  {errors.expiryDate && (
                    <p className="mt-2 text-sm font-medium text-destructive">
                      {errors.expiryDate.message}
                    </p>
                  )}
                </CardContent>
              )}
            </Card>
            
            <Card className="border-dashed">
              <CardHeader>
                <CardTitle>Бърз преглед</CardTitle>
                <CardDescription>
                  Преглед на артикула
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Статус</p>
                    <Badge 
                      variant={
                        quantity === 0 
                          ? 'destructive' 
                          : quantity <= minQuantity 
                            ? 'warning' 
                            : 'default'
                      }
                    >
                      {quantity === 0 
                        ? 'Няма наличност' 
                        : quantity <= minQuantity 
                          ? 'Ниско количество' 
                          : 'В наличност'}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">Наличност</p>
                    <p className="text-xl font-bold">{quantity} {watch('unit') || 'бр.'}</p>
                  </div>
                </div>
                
                {watch('purchasePrice') && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Обща стойност</p>
                    <p className="text-2xl font-bold">
                      {((watch('purchasePrice') || 0) * quantity).toFixed(2)} лв.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {watch('purchasePrice')?.toFixed(2)} лв. × {quantity} {watch('unit')}
                    </p>
                  </div>
                )}
                
                {hasExpiryDate && watch('expiryDate') && (
                  <div className="space-y-2 pt-2 border-t">
                    <p className="text-sm font-medium">Срок на годност</p>
                    <p className="text-sm">
                      {format(new Date(watch('expiryDate')!), 'dd.MM.yyyy', { locale: bg })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Оставащи дни: {Math.ceil((new Date(watch('expiryDate')!).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {errors.root && (
              <div className="p-4 bg-destructive/10 border border-destructive rounded-md">
                <div className="flex items-center gap-2 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <p className="text-sm font-medium">
                    {errors.root.message}
                  </p>
                </div>
              </div>
            )}
            
            <div className="flex flex-col gap-2">
              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Запазване...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    {isEditing ? 'Запази промените' : 'Създай артикул'}
                  </>
                )}
              </Button>
              
              <Button 
                type="button" 
                variant="outline" 
                className="w-full" 
                onClick={() => navigate('/inventory')}
                disabled={isSubmitting}
              >
                <X className="mr-2 h-4 w-4" />
                Отказ
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default InventoryItemForm;
