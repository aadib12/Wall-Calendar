// src/utils/dateUtils.js
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  parseISO,
  isAfter,
  isBefore,
  addMonths,
  subMonths,
} from 'date-fns';

export {
  format,
  startOfMonth,
  endOfMonth,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  parseISO,
  isAfter,
  isBefore,
  addMonths,
  subMonths,
};

/** Returns all calendar cells (including padding days) for a given month view. */
export function getCalendarDays(date) {
  const start = startOfWeek(startOfMonth(date), { weekStartsOn: 0 });
  const end   = endOfWeek(endOfMonth(date),     { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
}

/** Format a Date to ISO date string YYYY-MM-DD */
export function toISO(date) {
  return format(date, 'yyyy-MM-dd');
}

/** Check if a date string falls on/between two date strings */
export function isInRange(dateStr, startStr, endStr) {
  if (!startStr || !endStr) return false;
  try {
    const d = parseISO(dateStr);
    const s = parseISO(startStr);
    const e = parseISO(endStr);
    const [from, to] = isAfter(s, e) ? [e, s] : [s, e];
    return isWithinInterval(d, { start: from, end: to });
  } catch {
    return false;
  }
}

/** Returns events that visually span a given day */
export function getEventsForDay(events, dateStr) {
  return events.filter(ev => {
    return isInRange(dateStr, ev.startDate, ev.endDate) ||
           ev.startDate === dateStr ||
           ev.endDate === dateStr;
  });
}

/** Returns whether an event starts on this day (for rendering multi-day start) */
export function eventStartsOn(event, dateStr) {
  return event.startDate === dateStr;
}

/** Returns whether an event ends on this day */
export function eventEndsOn(event, dateStr) {
  return event.endDate === dateStr;
}

/** Generate a unique ID */
export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

/** Times list for dropdowns */
export function generateTimes() {
  const times = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 30) {
      const hh = h % 12 === 0 ? 12 : h % 12;
      const mm = m.toString().padStart(2, '0');
      const ampm = h < 12 ? 'AM' : 'PM';
      times.push(`${hh}:${mm} ${ampm}`);
    }
  }
  return times;
}
