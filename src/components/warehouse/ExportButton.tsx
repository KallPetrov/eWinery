import React from 'react';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { Download } from 'lucide-react';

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
      console.warn('Няма данни за експорт');
      return;
    }

    try {
      // Подготвяме данните за експорт
      const ws = XLSX.utils.json_to_sheet(data);
      
      // Създаваме работна книга с подходящи стилове
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Данни');
      
      // Задаваме ширина на колоните
      const wscols = [
        { wch: 15 }, // Ширина на колоните
        { wch: 30 },
        { wch: 15 },
        { wch: 15 },
        { wch: 15 },
      ];
      ws['!cols'] = wscols;
      
      // Генерираме Excel файл
      const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      
      // Запазваме файла
      saveAs(blob, `${fileName}_${new Date().toISOString().split('T')[0]}.xlsx`);
    } catch (error) {
      console.error('Грешка при експорт на данни:', error);
    }
  };

  return (
    <button
      onClick={exportToExcel}
      disabled={disabled || !data || data.length === 0}
      className={`inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      <Download className="h-4 w-4 mr-1" />
      {buttonText}
    </button>
  );
};

export default ExportButton;
