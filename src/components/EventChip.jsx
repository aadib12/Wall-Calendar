// src/components/EventChip.jsx
import React from 'react';
import { COLORS } from '../data/events';
import styles from './EventChip.module.css';

export default function EventChip({ event, onClick, isStart, isEnd, isContinue }) {
  const colorObj = COLORS.find(c => c.id === event.color) || COLORS[0];

  const classes = [
    styles.chip,
    isStart && !isEnd ? styles.chipStart : '',
    isEnd && !isStart ? styles.chipEnd : '',
    isContinue && !isStart && !isEnd ? styles.chipMiddle : '',
    isStart && isEnd ? styles.chipSingle : '',
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      style={{ '--event-color': colorObj.value }}
      onClick={(e) => { e.stopPropagation(); onClick(event); }}
      title={event.title}
    >
      {(isStart || isEnd || (!isContinue)) && (
        <span className={styles.chipText}>
          {!event.allDay && isStart && (
            <span className={styles.chipTime}>{event.startTime.replace(':00', '')}</span>
          )}
          {event.title}
        </span>
      )}
    </div>
  );
}
