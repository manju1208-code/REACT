# 🌙 Mood Journal

A beautiful dark-themed mood journaling app built with React.

## Project Structure

```
mood-journal/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx       # App title & tagline
│   │   ├── MoodPicker.jsx   # Row of mood buttons
│   │   ├── EntryForm.jsx    # Mood picker + textarea + submit
│   │   ├── EntryCard.jsx    # Single journal entry card
│   │   ├── EntryList.jsx    # Filter bar + list of cards
│   │   ├── StatsBar.jsx     # Entries / top mood / days stats
│   │   └── FilterBar.jsx    # Mood filter tabs
│   ├── hooks/
│   │   └── useEntries.js    # localStorage persistence hook
│   ├── utils/
│   │   └── format.js        # Date & time formatting helpers
│   ├── constants.js         # MOODS data, MAX_CHARS, STORAGE_KEY
│   ├── App.css              # All global styles
│   ├── App.jsx              # Root component
│   └── index.js            # ReactDOM entry point
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

### Run in VS Code

1. **Open the folder in VS Code**
   ```
   File → Open Folder → select mood-journal/
   ```

2. **Open the integrated terminal**
   ```
   Terminal → New Terminal  (or Ctrl + `)
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the dev server**
   ```bash
   npm start
   ```

5. The app opens automatically at **http://localhost:3000**

## Features

- 6 moods: Good, Calm, Hyped, Low, Loved, Lost
- Animated color orbs that shift to match your mood
- Entries saved to `localStorage` — survive page refresh
- Stats bar: total entries, top mood, days journaled
- Filter entries by mood
- Delete individual entries
