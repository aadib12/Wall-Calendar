// src/components/EventDetailPopover.jsx
import React, { useEffect, useRef } from 'react';
import { format, parseISO } from 'date-fns';
import { X, Clock, MapPin, Calendar, Edit2, Trash2 } from 'lucide-react';
import { COLORS } from '../data/events';
import styles from './EventDetailPopover.module.css';

export default function EventDetailPopover({ event, onEdit, onDelete, onClose }) {
  const ref = useRef(null);
  const colorObj = COLORS.find(c => c.id === event.color) || COLORS[0];

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const fmtDate = (iso) => {
    try { return format(parseISO(iso), 'MMMM d, yyyy'); } catch { return iso; }
  };

  const isSameDate = event.startDate === event.endDate;

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`${styles.popover} slide-up`} ref={ref}>
        {/* Color stripe */}
        <div className={styles.stripe} style={{ background: colorObj.value }} />

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <span className={styles.colorDot} style={{ background: colorObj.value }} />
            <h3 className={styles.title}>{event.title}</h3>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.iconBtn} onClick={() => onEdit(event)} title="Edit">
              <Edit2 size={14} />
            </button>
            <button className={styles.iconBtn} onClick={() => onDelete(event.id)} title="Delete">
              <Trash2 size={14} />
            </button>
            <button className={styles.iconBtn} onClick={onClose} title="Close">
              <X size={14} />
            </button>
          </div>
        </div>

        <div className={styles.body}>
          {/* Date / time */}
          <div className={styles.row}>
            <Calendar size={13} className={styles.rowIcon} />
            <div className={styles.rowText}>
              {isSameDate ? fmtDate(event.startDate) : `${fmtDate(event.startDate)} – ${fmtDate(event.endDate)}`}
            </div>
          </div>

          {!event.allDay && (
            <div className={styles.row}>
              <Clock size={13} className={styles.rowIcon} />
              <div className={styles.rowText}>{event.startTime} – {event.endTime}</div>
            </div>
          )}

          {event.allDay && (
            <div className={styles.row}>
              <Clock size={13} className={styles.rowIcon} />
              <div className={styles.rowText}>All day</div>
            </div>
          )}

          {event.location && (
            <div className={styles.row}>
              <MapPin size={13} className={styles.rowIcon} />
              <div className={styles.rowText}>{event.location}</div>
            </div>
          )}

          {event.description && (
            <p className={styles.description}>{event.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}
