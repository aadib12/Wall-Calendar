// src/data/events.js
// Pre-seeded events for demo. Color keys map to CSS variables.

export const COLORS = [
  { id: 'blue',   label: 'Blue',   value: '#4fc3f7' },
  { id: 'amber',  label: 'Amber',  value: '#ffb74d' },
  { id: 'purple', label: 'Purple', value: '#9c78f5' },
  { id: 'rose',   label: 'Rose',   value: '#f06292' },
  { id: 'teal',   label: 'Teal',   value: '#26c6a2' },
  { id: 'orange', label: 'Orange', value: '#ff9800' },
];

const now = new Date();
const y = now.getFullYear();
const m = now.getMonth();

function d(day, month = m, year = y) {
  return new Date(year, month, day).toISOString().split('T')[0];
}

export const INITIAL_EVENTS = [
  {
    id: '1',
    title: 'Team Meeting',
    description: 'Weekly sync with the product team. Review sprint progress.',
    startDate: d(7),
    endDate: d(7),
    startTime: '10:00 AM',
    endTime: '11:00 AM',
    allDay: false,
    location: 'Zoom',
    color: 'blue',
  },
  {
    id: '2',
    title: 'Lunch with Client',
    description: 'Quarterly review lunch.',
    startDate: d(8),
    endDate: d(8),
    startTime: '12:00 PM',
    endTime: '1:30 PM',
    allDay: false,
    location: 'The Grand Bistro',
    color: 'teal',
  },
  {
    id: '3',
    title: 'Product Launch',
    description: 'Official launch of v2.0.',
    startDate: d(10),
    endDate: d(11),
    startTime: '9:00 AM',
    endTime: '5:00 PM',
    allDay: false,
    location: 'HQ Auditorium',
    color: 'purple',
  },
  {
    id: '4',
    title: 'Sales Conference',
    description: 'Annual sales strategy conference.',
    startDate: d(11),
    endDate: d(11),
    startTime: '2:30 PM',
    endTime: '6:00 PM',
    allDay: false,
    location: 'Convention Center',
    color: 'rose',
  },
  {
    id: '5',
    title: 'Project Deadline',
    description: 'Final submission for Q2 deliverables.',
    startDate: d(29, m - 1),
    endDate: d(29, m - 1),
    startTime: '1:00 PM',
    endTime: '1:00 PM',
    allDay: false,
    location: '',
    color: 'amber',
  },
  {
    id: '6',
    title: 'Marketing Strategy Session',
    description: 'Quarterly marketing planning.',
    startDate: d(16),
    endDate: d(16),
    startTime: '10:00 AM',
    endTime: '12:00 PM',
    allDay: false,
    location: 'Conference Room B',
    color: 'teal',
  },
  {
    id: '7',
    title: 'Annual Shareholders Meeting',
    description: 'Yearly report and Q&A with shareholders.',
    startDate: d(24),
    endDate: d(24),
    startTime: '9:00 AM',
    endTime: '12:00 PM',
    allDay: false,
    location: 'Board Room',
    color: 'blue',
  },
  {
    id: '8',
    title: 'Design Sprint',
    description: 'Three-day design sprint for new feature.',
    startDate: d(12),
    endDate: d(13),
    startTime: '9:00 AM',
    endTime: '5:00 PM',
    allDay: false,
    location: 'Studio 4',
    color: 'purple',
  },
  {
    id: '9',
    title: 'Code Review',
    description: 'Peer review session for auth module.',
    startDate: d(12),
    endDate: d(12),
    startTime: '2:00 PM',
    endTime: '3:30 PM',
    allDay: false,
    location: 'Slack huddle',
    color: 'rose',
  },
  {
    id: '10',
    title: 'Offsite Retreat',
    description: 'Team offsite — strategy and bonding.',
    startDate: d(12),
    endDate: d(12),
    startTime: '9:00 AM',
    endTime: '5:00 PM',
    allDay: true,
    location: 'Mountain Lodge',
    color: 'amber',
  },
  {
    id: '11',
    title: 'Team Meeting',
    description: 'Weekly sync.',
    startDate: d(12),
    endDate: d(12),
    startTime: '9:00 AM',
    endTime: '10:00 AM',
    allDay: false,
    location: 'Zoom',
    color: 'blue',
  },
];

// Month hero images (unsplash)
export const MONTH_IMAGES = [
  'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80', // Jan
  'https://images.unsplash.com/photo-1548777123-e216912481808?w=800&q=80',  // Feb - fallback below
  'https://images.unsplash.com/photo-1490682143684-14369e18dce8?w=800&q=80', // Mar
  'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=80', // Apr
  'https://images.unsplash.com/photo-1491466424936-e304919aada7?w=800&q=80', // May
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', // Jun
  'https://images.unsplash.com/photo-1468581264429-2548ef9eb732?w=800&q=80', // Jul
  'https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?w=800&q=80', // Aug
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', // Sep
  'https://images.unsplash.com/photo-1505248051568-2f5feab0b843?w=800&q=80', // Oct
  'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80', // Nov
  'https://images.unsplash.com/photo-1477601263568-180e2c6d046e?w=800&q=80', // Dec
];
