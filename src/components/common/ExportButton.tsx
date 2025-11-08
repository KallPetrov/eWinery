import React from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Download, FileText, FileSpreadsheet, FileImage } from 'lucide-react';
import { exportToCSV, exportToExcel, exportToPDF, exportChartAsImage } from '@/utils/exportUtils';

interface ExportButtonProps {
  data?: any[];
  filename?: string;
  elementId?: string;
  chartId?: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
}

export default function ExportButton({
  data,
  filename = 'export',
  elementId,
  chartId,
  variant = 'outline',
  size = 'default',
  className = ''
}: ExportButtonProps) {
  const handleExport = (format: 'csv' | 'excel' | 'pdf' | 'image') => {
    try {
      switch (format) {
        case 'csv':
          if (data) exportToCSV(data, filename);
          break;
        case 'excel':
          if (data) exportToExcel(data, filename);
          break;
        case 'pdf':
          if (elementId) exportToPDF(elementId, filename);
          break;
        case 'image':
          if (chartId) exportChartAsImage(chartId, filename);
          break;
      }
    } catch (error) {
      console.error('Export error:', error);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          <Download className="h-4 w-4 mr-2" />
          Експорт
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {data && (
          <>
            <DropdownMenuItem onClick={() => handleExport('csv')}>
              <FileText className="h-4 w-4 mr-2" />
              Експорт като CSV
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport('excel')}>
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              Експорт като Excel
            </DropdownMenuItem>
          </>
        )}
        {elementId && (
          <DropdownMenuItem onClick={() => handleExport('pdf')}>
            <FileText className="h-4 w-4 mr-2" />
            Експорт като PDF
          </DropdownMenuItem>
        )}
        {chartId && (
          <DropdownMenuItem onClick={() => handleExport('image')}>
            <FileImage className="h-4 w-4 mr-2" />
            Експорт графика
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
