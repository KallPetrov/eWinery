import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DateRangePickerProps {
  className?: string
  date: DateRange | undefined
  onUpdate: (date: DateRange | undefined) => void
  align?: "start" | "center" | "end"
  locale?: string
  showCompare?: boolean
}

export function DateRangePicker({
  className,
  date,
  onUpdate,
  align = "end",
  locale = "en",
  showCompare = true,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  
  // Format date range for display
  const formatDateRange = (range: DateRange | undefined) => {
    if (!range?.from) {
      return <span>Изберете период</span>
    }
    
    const fromStr = range.from ? format(range.from, 'dd.MM.yyyy', { locale: require(`date-fns/locale/${locale}`) }) : ''
    
    if (range.to) {
      const toStr = format(range.to, 'dd.MM.yyyy', { locale: require(`date-fns/locale/${locale}`) })
      return (
        <span>
          {fromStr} - {toStr}
        </span>
      )
    }
    
    return <span>{fromStr}</span>
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant="outline"
            className={cn(
              "w-[300px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, 'dd MMM yyyy', { locale: require(`date-fns/locale/${locale}`) })} -{" "}
                  {format(date.to, 'dd MMM yyyy', { locale: require(`date-fns/locale/${locale}`) })}
                </>
              ) : (
                format(date.from, 'dd MMM yyyy', { locale: require(`date-fns/locale/${locale}`) })
              )
            ) : (
              <span>Изберете период</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align={align}>
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={onUpdate}
            numberOfMonths={2}
            locale={require(`date-fns/locale/${locale}`)}
          />
          
          {showCompare && (
            <div className="p-4 pt-0">
              <h4 className="mb-2 text-sm font-medium">Бърз избор</h4>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const today = new Date()
                    onUpdate({
                      from: new Date(today.getFullYear(), today.getMonth(), 1),
                      to: today
                    })
                    setIsOpen(false)
                  }}
                >
                  Този месец
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const today = new Date()
                    onUpdate({
                      from: new Date(today.getFullYear(), today.getMonth() - 1, 1),
                      to: new Date(today.getFullYear(), today.getMonth(), 0)
                    })
                    setIsOpen(false)
                  }}
                >
                  Миналия месец
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const today = new Date()
                    onUpdate({
                      from: new Date(today.getFullYear(), 0, 1),
                      to: today
                    })
                    setIsOpen(false)
                  }}
                >
                  Тази година
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const today = new Date()
                    onUpdate({
                      from: new Date(today.getFullYear() - 1, 0, 1),
                      to: new Date(today.getFullYear() - 1, 11, 31)
                    })
                    setIsOpen(false)
                  }}
                >
                  Миналата година
                </Button>
              </div>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  )
}
