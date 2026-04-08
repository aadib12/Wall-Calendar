// src/App.jsx
import React, { useState, useEffect } from 'react';
import useCalendar from './hooks/useCalendar';
import CalendarHeader from './components/CalendarHeader';
import HeroPanel from './components/HeroPanel';
import MonthGrid from './components/MonthGrid';
import WeekView from './components/WeekView';
import EventModal from './components/EventModal';
import EventDetailPopover from './components/EventDetailPopover';
import styles from './App.module.css';

export default function App() {
  const cal = useCalendar();
  const [theme, setTheme] = useState(() => localStorage.getItem('cal_theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('cal_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <div className={styles.app}>
      <CalendarHeader
        currentDate={cal.currentDate}
        onPrev={cal.prevMonth}
        onNext={cal.nextMonth}
        onToday={cal.goToday}
        onNewEvent={cal.openNewEvent}
        view={cal.view}
        onViewChange={cal.setView}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className={styles.body}>
        <HeroPanel
          currentDate={cal.currentDate}
          selectedRange={cal.selectedRange}
          events={cal.events}
          theme={theme}
        />
        <div className={styles.calendarArea}>
          {cal.view === 'month' ? (
            <MonthGrid
              currentDate={cal.currentDate}
              events={cal.events}
              selectedRange={cal.selectedRange}
              hoverDate={cal.hoverDate}
              onDayClick={cal.handleDayClick}
              onHover={cal.setHoverDate}
              onEventClick={cal.setDetailEvent}
              onNewEvent={cal.openNewEvent}
            />
          ) : (
            <WeekView
              currentDate={cal.currentDate}
              events={cal.events}
              onEventClick={cal.setDetailEvent}
              onNewEvent={cal.openNewEvent}
            />
          )}
        </div>
      </div>

      {cal.modalOpen && cal.editingEvent && (
        <EventModal
          event={cal.editingEvent}
          onSave={cal.saveEvent}
          onDelete={cal.deleteEvent}
          onClose={cal.closeModal}
        />
      )}

      {cal.detailEvent && (
        <EventDetailPopover
          event={cal.detailEvent}
          onEdit={cal.openEditEvent}
          onDelete={cal.deleteEvent}
          onClose={() => cal.setDetailEvent(null)}
        />
      )}
    </div>
  );
}
