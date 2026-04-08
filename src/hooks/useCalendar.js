// src/hooks/useCalendar.js
import { useState, useCallback, useEffect } from 'react';
import { addMonths, subMonths, toISO, uid } from '../utils/dateUtils';
import { INITIAL_EVENTS } from '../data/events';

const STORAGE_KEY = 'wall_calendar_events';

function loadEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_EVENTS;
  } catch {
    return INITIAL_EVENTS;
  }
}

function saveEvents(events) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {}
}

export default function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents]           = useState(loadEvents);
  const [selectedRange, setSelectedRange] = useState({ start: null, end: null });
  const [hoverDate, setHoverDate]     = useState(null);
  const [modalOpen, setModalOpen]     = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [detailEvent, setDetailEvent] = useState(null);
  const [view, setView]               = useState('month'); // 'month' | 'week'

  // Persist events
  useEffect(() => { saveEvents(events); }, [events]);

  const prevMonth = useCallback(() => setCurrentDate(d => subMonths(d, 1)), []);
  const nextMonth = useCallback(() => setCurrentDate(d => addMonths(d, 1)), []);
  const goToday   = useCallback(() => setCurrentDate(new Date()), []);

  /** Handle cell click — range selection logic */
  const handleDayClick = useCallback((date) => {
    const iso = toISO(date);
    setSelectedRange(prev => {
      // If no start or both set, start fresh
      if (!prev.start || (prev.start && prev.end)) {
        return { start: iso, end: null };
      }
      // second click — set end
      return { start: prev.start, end: iso };
    });
  }, []);

  /** Open new event modal, optionally pre-filling date */
  const openNewEvent = useCallback((dateStr) => {
    setEditingEvent({
      id: null,
      title: '',
      description: '',
      startDate: dateStr || toISO(new Date()),
      endDate: dateStr || toISO(new Date()),
      startTime: '9:00 AM',
      endTime: '10:00 AM',
      allDay: false,
      location: '',
      color: 'blue',
    });
    setModalOpen(true);
  }, []);

  /** Open edit modal for existing event */
  const openEditEvent = useCallback((event) => {
    setEditingEvent({ ...event });
    setDetailEvent(null);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditingEvent(null);
  }, []);

  const saveEvent = useCallback((eventData) => {
    setEvents(prev => {
      if (eventData.id) {
        return prev.map(e => e.id === eventData.id ? eventData : e);
      }
      return [...prev, { ...eventData, id: uid() }];
    });
    closeModal();
  }, [closeModal]);

  const deleteEvent = useCallback((id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    setDetailEvent(null);
    closeModal();
  }, [closeModal]);

  return {
    currentDate,
    events,
    selectedRange,
    hoverDate,
    modalOpen,
    editingEvent,
    detailEvent,
    view,
    prevMonth,
    nextMonth,
    goToday,
    handleDayClick,
    setHoverDate,
    openNewEvent,
    openEditEvent,
    closeModal,
    saveEvent,
    deleteEvent,
    setDetailEvent,
    setView,
    setSelectedRange,
  };
}
