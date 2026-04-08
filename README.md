<<<<<<< HEAD
# Wall-Calendar
Frontend Engineering Challenge: Interactive Calendar Component
=======
# 🗓 Wall Calendar – Interactive React Component

A polished, dark-themed interactive calendar built with React, inspired by a physical wall calendar aesthetic.

## ✨ Features

- Wall Calendar Aesthetic — hero panel with monthly photo, spiral binding, notes area
- Month View — 7-column grid, today highlight, overflow handling
- Week View — hour-by-hour time grid
- Day Range Selection — click start → hover preview → click end, blue range highlight
- Event Modal — title, description, dates, times, all-day, location, color etiquette
- Event Detail Popover — click event chip to view/edit/delete
- 6 Color Labels — blue, amber, purple, rose, teal, orange
- Fully Responsive — desktop side-by-side; tablet/mobile stacked
- localStorage Persistence — events survive page refresh

## 📁 Structure

```
src/
├── components/
│   ├── CalendarHeader.jsx + .module.css   # Nav bar
│   ├── DayCell.jsx + .module.css          # Day cell with range highlight
│   ├── EventChip.jsx + .module.css        # Event pill in cells
│   ├── EventDetailPopover.jsx + .module.css
│   ├── EventModal.jsx + .module.css       # Create/edit modal
│   ├── HeroPanel.jsx + .module.css        # Left wall-calendar panel
│   ├── MonthGrid.jsx + .module.css        # Month grid
│   └── WeekView.jsx + .module.css         # Week time grid
├── data/events.js          # Mock events, colors, hero images
├── hooks/useCalendar.js    # All state management
├── utils/dateUtils.js      # date-fns helpers
├── styles/globals.css      # CSS variables, resets
├── App.jsx + App.module.css
└── index.js
```

## 🚀 Run Locally — Step by Step

### Step 1 — Prerequisites
```bash
node --version   # v16+ required
```
Download from https://nodejs.org if needed.

### Step 2 — Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/wall-calendar.git
cd wall-calendar
```

### Step 3 — Install dependencies
```bash
npm install
```
Installs: react, react-dom, date-fns, lucide-react

### Step 4 — Start dev server
```bash
npm start
```
Opens at http://localhost:3000

### Step 5 — Build for production
```bash
npm run build
```
Static files output to `build/`

## 🌐 Deploy

**Vercel:**
```bash
npx vercel
```

**Netlify:**
Drag `build/` folder to https://app.netlify.com/drop

## 🖱 Usage

| Action | How |
|---|---|
| Navigate months | ← → arrows |
| Switch Month/Week | Toggle in header |
| Select date range | Click start → hover → click end |
| Create event | + New event button OR double-click cell |
| View event | Click any event chip |
| Edit/Delete | Icons in detail popover |

## 📦 Dependencies

- react ^18
- date-fns ^3
- lucide-react
>>>>>>> 6eddd54 (interactive wall calendar)
