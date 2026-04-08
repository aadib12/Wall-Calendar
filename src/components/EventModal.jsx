// src/components/EventModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { format, parseISO } from 'date-fns';
import { X, Calendar, Clock, MapPin, Trash2 } from 'lucide-react';
import { COLORS } from '../data/events';
import { generateTimes as genTimes } from '../utils/dateUtils';
import styles from './EventModal.module.css';

const TIMES = genTimes();

export default function EventModal({ event, onSave, onDelete, onClose }) {
  const [form, setForm] = useState({ ...event });
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) { titleRef.current?.focus(); return; }
    onSave(form);
  };

  // const fmtDate = (iso) => {
  //   try { return format(parseISO(iso), 'MMMM do, yyyy'); } catch { return iso; }
  // };

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`${styles.modal} slide-up`} role="dialog" aria-modal="true">
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.heading}>{form.id ? 'Edit Event' : 'New Event'}</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Title */}
          <div className={styles.field}>
            <label className={styles.label}>Title</label>
            <input
              ref={titleRef}
              className={styles.input}
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="Event title"
              required
            />
          </div>

          {/* Description */}
          <div className={styles.field}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.textarea}
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Add a description..."
              rows={3}
            />
          </div>

          {/* Start + End Dates & Times */}
          <div className={styles.dateGrid}>
            <div className={styles.field}>
              <label className={styles.label}>Start Date</label>
              <div className={styles.inputIcon}>
                <input
                  className={styles.input}
                  type="date"
                  value={form.startDate}
                  onChange={e => set('startDate', e.target.value)}
                />
                <Calendar size={15} className={styles.icon} />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Start Time</label>
              <div className={styles.inputIcon}>
                <select
                  className={styles.select}
                  value={form.startTime}
                  onChange={e => set('startTime', e.target.value)}
                  disabled={form.allDay}
                >
                  {TIMES.map(t => <option key={t}>{t}</option>)}
                </select>
                <Clock size={15} className={styles.icon} />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>End Date</label>
              <div className={styles.inputIcon}>
                <input
                  className={styles.input}
                  type="date"
                  value={form.endDate}
                  onChange={e => set('endDate', e.target.value)}
                />
                <Calendar size={15} className={styles.icon} />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>End Time</label>
              <div className={styles.inputIcon}>
                <select
                  className={styles.select}
                  value={form.endTime}
                  onChange={e => set('endTime', e.target.value)}
                  disabled={form.allDay}
                >
                  {TIMES.map(t => <option key={t}>{t}</option>)}
                </select>
                <Clock size={15} className={styles.icon} />
              </div>
            </div>
          </div>

          {/* All Day */}
          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={form.allDay}
              onChange={e => set('allDay', e.target.checked)}
            />
            <span className={styles.checkLabel}>All day</span>
          </label>

          {/* Location */}
          <div className={styles.field}>
            <label className={styles.label}>Location</label>
            <div className={styles.inputIcon}>
              <input
                className={styles.input}
                value={form.location}
                onChange={e => set('location', e.target.value)}
                placeholder="Add location"
              />
              <MapPin size={15} className={styles.icon} />
            </div>
          </div>

          {/* Color / Etiquette */}
          <div className={styles.field}>
            <label className={styles.label}>Etiquette</label>
            <div className={styles.colorRow}>
              {COLORS.map(c => (
                <button
                  key={c.id}
                  type="button"
                  className={`${styles.colorDot} ${form.color === c.id ? styles.colorSelected : ''}`}
                  style={{ background: c.value }}
                  onClick={() => set('color', c.id)}
                  aria-label={c.label}
                  title={c.label}
                />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            {form.id && (
              <button
                type="button"
                className={styles.deleteBtn}
                onClick={() => onDelete(form.id)}
              >
                <Trash2 size={15} />
                Delete
              </button>
            )}
            <div className={styles.rightActions}>
              <button type="button" className={styles.cancelBtn} onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className={styles.saveBtn}>
                Save
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
