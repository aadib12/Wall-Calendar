// src/components/MonthGrid.jsx
import React from 'react';
import { getCalendarDays } from '../utils/dateUtils';
import DayCell from './DayCell';
import styles from './MonthGrid.module.css';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function MonthGrid({
  currentDate,
  events,
  selectedRange,
  hoverDate,
  onDayClick,
  onHover,
  onEventClick,
  onNewEvent,
}) {
  const days = getCalendarDays(currentDate);

  return (
    <div className={styles.grid}>
      {/* Weekday headers */}
      <div className={styles.weekdays}>
        {WEEKDAYS.map(d => (
          <div key={d} className={styles.weekday}>{d}</div>
        ))}
      </div>

      {/* Day cells */}
      <div className={styles.cells}>
        {days.map(date => (
          <DayCell
            key={date.toISOString()}
            date={date}
            currentDate={currentDate}
            events={events}
            selectedRange={selectedRange}
            hoverDate={hoverDate}
            onDayClick={onDayClick}
            onHover={onHover}
            onEventClick={onEventClick}
            onNewEvent={onNewEvent}
          />
        ))}
      </div>
    </div>
  );
}
