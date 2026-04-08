// src/components/DayCell.jsx
import React, { useMemo } from 'react';
import { isSameDay, isSameMonth, parseISO, isAfter, isBefore } from 'date-fns';
import { toISO, getEventsForDay } from '../utils/dateUtils';
import EventChip from './EventChip';
import styles from './DayCell.module.css';

const MAX_VISIBLE = 3;

export default function DayCell({
  date, currentDate, events, selectedRange, hoverDate,
  onDayClick, onHover, onEventClick, onNewEvent,
}) {
  const iso            = toISO(date);
  const isToday        = isSameDay(date, new Date());
  const isCurrentMonth = isSameMonth(date, currentDate);
  const dow            = date.getDay(); // 0=Sun, 6=Sat

  const { start, end } = selectedRange;
  const effectiveEnd   = end || hoverDate;
  let isRangeStart = false, isRangeEnd = false, isInRange = false;

  if (start) {
    const sDate = parseISO(start);
    const eDate = effectiveEnd ? parseISO(effectiveEnd) : null;
    const [from, to] = eDate && isAfter(sDate, eDate) ? [eDate, sDate] : [sDate, eDate];
    isRangeStart = isSameDay(date, from);
    isRangeEnd   = to && isSameDay(date, to);
    isInRange    = to && !isSameDay(date, from) && !isSameDay(date, to)
                   && isAfter(date, from) && isBefore(date, to);
  }

  const dayEvents = useMemo(() => (
    getEventsForDay(events, iso).sort((a, b) => {
      if (a.allDay && !b.allDay) return -1;
      if (!a.allDay && b.allDay) return 1;
      return 0;
    })
  ), [events, iso]);

  const visibleEvents = dayEvents.slice(0, MAX_VISIBLE);
  const overflow      = dayEvents.length - MAX_VISIBLE;

  const cellClass = [
    styles.cell,
    !isCurrentMonth  ? styles.otherMonth  : '',
    isToday          ? styles.today        : '',
    isRangeStart     ? styles.rangeStart   : '',
    isRangeEnd       ? styles.rangeEnd     : '',
    isInRange        ? styles.inRange      : '',
    dow === 0        ? styles.isSun        : '',
    dow === 6        ? styles.isSat        : '',
  ].filter(Boolean).join(' ');

  return (
    <div
      className={cellClass}
      onClick={() => onDayClick(date)}
      onMouseEnter={() => onHover(iso)}
      onMouseLeave={() => onHover(null)}
      onDoubleClick={e => { e.stopPropagation(); onNewEvent(iso); }}
    >
      <div className={styles.dayNum}>
        <span className={styles.dayNumInner}>{date.getDate()}</span>
      </div>
      <div className={styles.events}>
        {visibleEvents.map(ev => (
          <EventChip
            key={ev.id + iso}
            event={ev}
            isStart={ev.startDate === iso}
            isEnd={ev.endDate === iso}
            isContinue={ev.startDate !== iso && ev.endDate !== iso}
            onClick={onEventClick}
          />
        ))}
        {overflow > 0 && (
          <div className={styles.overflow}>+ {overflow} more</div>
        )}
      </div>
    </div>
  );
}
