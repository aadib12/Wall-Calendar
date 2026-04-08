// src/components/CalendarHeader.jsx
import React from 'react';
import { ChevronLeft, ChevronRight, Plus, Sun, Moon } from 'lucide-react';
import { format } from 'date-fns';
import styles from './CalendarHeader.module.css';

export default function CalendarHeader({
  currentDate, onPrev, onNext, onToday,
  onNewEvent, view, onViewChange, theme, onToggleTheme,
}) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.todayBtn} onClick={onToday}>Today</button>
        <div className={styles.navGroup}>
          <button className={styles.navBtn} onClick={onPrev} aria-label="Previous month">
            <ChevronLeft size={16} strokeWidth={2.5} />
          </button>
          <button className={styles.navBtn} onClick={onNext} aria-label="Next month">
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>
        <h1 className={styles.title}>{format(currentDate, 'MMMM yyyy')}</h1>
      </div>

      <div className={styles.right}>
        {/* View toggle */}
        <div className={styles.viewToggle}>
          {['month', 'week'].map(v => (
            <button
              key={v}
              className={`${styles.viewBtn} ${view === v ? styles.viewActive : ''}`}
              onClick={() => onViewChange(v)}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>

        {/* Theme toggle */}
        <button
          className={styles.themeBtn}
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark'
            ? <Sun size={16} strokeWidth={2} />
            : <Moon size={16} strokeWidth={2} />
          }
        </button>

        {/* New event */}
        <button className={styles.newBtn} onClick={() => onNewEvent(null)}>
          <Plus size={15} strokeWidth={2.5} />
          <span>New event</span>
        </button>
      </div>
    </header>
  );
}
