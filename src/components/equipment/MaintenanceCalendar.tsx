import React, { useRef, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useTheme } from '../../contexts/ThemeContext';

type MaintenanceEvent = {
  id: number;
  title: string;
  start: string;
  end?: string;
  priority: 'high' | 'medium' | 'low';
  status: 'scheduled' | 'in_progress' | 'completed';
};

type MaintenanceCalendarProps = {
  events: MaintenanceEvent[];
  onEventClick: (eventId: number) => void;
  onDateClick: (date: Date) => void;
};

const priorityColors = {
  high: '#EF4444',
  medium: '#F59E0B',
  low: '#3B82F6'
};

export default function MaintenanceCalendar({ events, onEventClick, onDateClick }: MaintenanceCalendarProps) {
  const { theme } = useTheme();
  const calendarRef = useRef<any>(null);

  // Format events for FullCalendar
  const calendarEvents = events.map(event => ({
    id: String(event.id),
    title: event.title,
    start: event.start,
    end: event.end,
    allDay: true,
    backgroundColor: priorityColors[event.priority],
    borderColor: priorityColors[event.priority],
    textColor: '#FFFFFF',
    className: `maintenance-event ${event.status} ${theme}`,
  }));

  // Handle event click
  const handleEventClick = (clickInfo: any) => {
    onEventClick(parseInt(clickInfo.event.id));
  };

  // Handle date click
  const handleDateClick = (arg: any) => {
    onDateClick(arg.date);
  };

  // Update calendar theme when theme changes
  useEffect(() => {
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      calendarApi.setOption('themeSystem', theme === 'dark' ? 'standard' : 'standard');
      calendarApi.refetchEvents();
    }
  }, [theme]);

  return (
    <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium">Календар за поддръжка</h3>
      </div>
      
      <div className="mt-4">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={calendarEvents}
          eventClick={handleEventClick}
          dateClick={handleDateClick}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,dayGridWeek'
          }}
          locale="bg"
          firstDay={1}
          height="auto"
          eventDisplay="block"
          themeSystem={theme === 'dark' ? 'standard' : 'standard'}
          buttonText={{
            today: 'Днес',
            month: 'Месец',
            week: 'Седмица'
          }}
        />
      </div>
    </div>
  );
}
