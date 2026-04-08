// src/components/HeroPanel.jsx
import React, { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { PenLine, CalendarDays } from 'lucide-react';
import { COLORS, MONTH_IMAGES } from '../data/events';
import styles from './HeroPanel.module.css';

const MONTH_THEMES = [
  'Frozen Peaks', 'Wild Romance', 'First Bloom', 'Chasing Light',
  'Open Skies',   'Endless Shore', 'Golden Hour', 'Last Summer',
  'Harvest Haze', 'Ember Season', 'Silent Frost', 'Winter Solstice',
];

export default function HeroPanel({ currentDate, selectedRange, events }) {
  const [notes, setNotes] = useState('');
  const m = currentDate.getMonth();

  // Range display
  const hasRange = !!selectedRange.start;
  const rangeEvents = hasRange
    ? events.filter(ev => {
        const lo = selectedRange.start < (selectedRange.end || selectedRange.start)
          ? selectedRange.start : (selectedRange.end || selectedRange.start);
        const hi = selectedRange.start > (selectedRange.end || selectedRange.start)
          ? selectedRange.start : (selectedRange.end || selectedRange.start);
        return ev.startDate >= lo && ev.startDate <= hi;
      }).slice(0, 4)
    : [];

  const monthEvCount = events.filter(ev => {
    try {
      const d = parseISO(ev.startDate);
      return d.getMonth() === currentDate.getMonth() && d.getFullYear() === currentDate.getFullYear();
    } catch { return false; }
  }).length;

  return (
    <aside className={styles.panel}>

      {/* ── Physical wall calendar card ── */}
      <div className={styles.calCard}>

        {/* Spiral binding holes at the top */}
        <div className={styles.spiralBar}>
          {Array.from({ length: 22 }).map((_, i) => (
            <div key={i} className={styles.hole} />
          ))}
        </div>

        {/* Hero photo */}
        <div className={styles.photoWrap}>
          <img
            src={MONTH_IMAGES[m]}
            alt={MONTH_THEMES[m]}
            className={styles.photo}
            onError={e => { e.target.src = MONTH_IMAGES[0]; }}
          />
          {/* Blue diagonal shape overlay — like the reference */}
          <div className={styles.shapeOverlay}>
            <svg viewBox="0 0 400 120" preserveAspectRatio="none" className={styles.shapeSvg}>
              <polygon points="0,120 160,30 260,120" fill="var(--accent)" opacity="0.92" />
              <polygon points="200,120 400,20 400,120" fill="var(--accent)" opacity="0.92" />
            </svg>
          </div>
          {/* Month/year badge on the shape */}
          <div className={styles.monthBadge}>
            <span className={styles.badgeYear}>{format(currentDate, 'yyyy')}</span>
            <span className={styles.badgeMonth}>{format(currentDate, 'MMMM').toUpperCase()}</span>
          </div>
        </div>

        {/* Notes + grid section below photo */}
        <div className={styles.bottomSection}>
          {/* Notes ruled lines (left side) */}
          <div className={styles.notesCol}>
            <span className={styles.notesLabel}>Notes</span>
            <div className={styles.ruledLines}>
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className={styles.ruledLine} />
              ))}
            </div>
            <textarea
              className={styles.notesInput}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Add notes…"
              spellCheck={false}
            />
          </div>
        </div>
      </div>

      {/* ── Selected range info ── */}
      {hasRange && (
        <div className={`${styles.rangeCard} fade-in`}>
          <div className={styles.rangeHeader}>
            <CalendarDays size={13} />
            <span>
              {selectedRange.end && selectedRange.end !== selectedRange.start
                ? `${format(parseISO(selectedRange.start < selectedRange.end ? selectedRange.start : selectedRange.end), 'MMM d')} – ${format(parseISO(selectedRange.start > selectedRange.end ? selectedRange.start : selectedRange.end), 'MMM d, yyyy')}`
                : format(parseISO(selectedRange.start), 'MMMM d, yyyy')
              }
            </span>
          </div>
          {rangeEvents.length > 0 ? (
            <div className={styles.rangeEvents}>
              {rangeEvents.map(ev => {
                const col = COLORS.find(c => c.id === ev.color)?.value || '#888';
                return (
                  <div key={ev.id} className={styles.rangeEv}>
                    <span className={styles.rangeEvDot} style={{ background: col }} />
                    <span className={styles.rangeEvName}>{ev.title}</span>
                    {!ev.allDay && <span className={styles.rangeEvTime}>{ev.startTime}</span>}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className={styles.rangeEmpty}>No events in this range</p>
          )}
        </div>
      )}

      {/* ── Stats row ── */}
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statNum}>{monthEvCount}</span>
          <span className={styles.statLabel}>This month</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>{events.length}</span>
          <span className={styles.statLabel}>Total</span>
        </div>
      </div>
    </aside>
  );
}
