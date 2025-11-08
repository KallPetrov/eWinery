import React from 'react';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ExportButtonProps {
  data: any[];
  fileName: string;
  buttonText?: string;
  disabled?: boolean;
  className?: string;
}

export const ExportButton: React.FC<ExportButtonProps> = ({
  data,
  fileName,
  buttonText = 'Експорт',
  disabled = false,
  className = '',
}) => {
  const exportToExcel = () => {
    if (!data || data.length === 0) {
      return;
    }

    try {
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Данни');
      
      const wscols = [
        { wch: 15 },
        { wch: 30 },
        { wch: 15 },
        { wch: 15 },
        { wch: 15 },
      ];
      ws['!cols'] = wscols;
      
      const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      
      saveAs(blob, `${fileName}_${new Date().toISOString().split('T')[0]}.xlsx`);
    } catch (error) {
      console.error('Грешка при експорт на данни:', error);
    }
  };

  return (
    <Button
      onClick={exportToExcel}
      disabled={disabled || !data || data.length === 0}
      variant="outline"
      className={className}
    >
      <Download className="h-4 w-4 mr-1" />
      {buttonText}
    </Button>
  );
};

export default ExportButton;