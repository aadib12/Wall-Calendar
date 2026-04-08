// src/components/WeekView.jsx
import React, { useMemo } from 'react';
import {
  startOfWeek, endOfWeek, eachDayOfInterval,
  format, isSameDay
} from 'date-fns';
import { COLORS } from '../data/events';
import { toISO, getEventsForDay } from '../utils/dateUtils';
import styles from './WeekView.module.css';

const HOURS = Array.from({ length: 24 }, (_, i) => i);

function formatHour(h) {
  if (h === 0)  return '12 AM';
  if (h === 12) return '12 PM';
  return h < 12 ? `${h} AM` : `${h - 12} PM`;
}

function timeToMinutes(timeStr) {
  // "9:00 AM" -> 540
  try {
    const [time, ampm] = timeStr.split(' ');
    let [h, m] = time.split(':').map(Number);
    if (ampm === 'PM' && h !== 12) h += 12;
    if (ampm === 'AM' && h === 12) h = 0;
    return h * 60 + m;
  } catch { return 0; }
}

export default function WeekView({ currentDate, events, onEventClick, onNewEvent }) {
  const days = useMemo(() => {
    const start = startOfWeek(currentDate, { weekStartsOn: 0 });
    const end   = endOfWeek(currentDate,   { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  return (
    <div className={styles.weekView}>
      {/* Header row */}
      <div className={styles.weekHeader}>
        <div className={styles.timeGutter} />
        {days.map(day => (
          <div key={day.toISOString()} className={`${styles.dayHeader} ${isSameDay(day, new Date()) ? styles.todayHeader : ''}`}>
            <span className={styles.dayName}>{format(day, 'EEE')}</span>
            <span className={`${styles.dayNum} ${isSameDay(day, new Date()) ? styles.todayNum : ''}`}>
              {format(day, 'd')}
            </span>
          </div>
        ))}
      </div>

      {/* Scrollable time grid */}
      <div className={styles.scrollArea}>
        <div className={styles.timeGrid}>
          {/* Hour labels */}
          <div className={styles.timeGutter}>
            {HOURS.map(h => (
              <div key={h} className={styles.hourLabel}>
                <span>{formatHour(h)}</span>
              </div>
            ))}
          </div>

          {/* Day columns */}
          {days.map(day => {
            const iso = toISO(day);
            const dayEvs = getEventsForDay(events, iso).filter(e => !e.allDay);

            return (
              <div
                key={iso}
                className={`${styles.dayCol} ${isSameDay(day, new Date()) ? styles.todayCol : ''}`}
                onDoubleClick={() => onNewEvent(iso)}
              >
                {HOURS.map(h => (
                  <div key={h} className={styles.hourCell} />
                ))}

                {dayEvs.map(ev => {
                  const top    = (timeToMinutes(ev.startTime) / 60) * 60; // 60px per hour
                  const height = Math.max(
                    ((timeToMinutes(ev.endTime) - timeToMinutes(ev.startTime)) / 60) * 60,
                    22
                  );
                  const color = COLORS.find(c => c.id === ev.color)?.value || '#4fc3f7';
                  return (
                    <div
                      key={ev.id}
                      className={styles.event}
                      style={{
                        top: `${top}px`,
                        height: `${height}px`,
                        '--event-color': color,
                      }}
                      onClick={(e) => { e.stopPropagation(); onEventClick(ev); }}
                      title={ev.title}
                    >
                      <span className={styles.evTitle}>{ev.title}</span>
                      {height > 30 && (
                        <span className={styles.evTime}>{ev.startTime}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
