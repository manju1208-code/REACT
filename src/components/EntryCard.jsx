import { MOODS } from "../constants";
import { formatDate, formatTime } from "../utils/format";

// EntryCard — displays a single journal entry
export default function EntryCard({ entry, onDelete }) {
  const mood = MOODS.find((m) => m.label === entry.mood);

  return (
    <div className="mj-entry">
      <div className="mj-entry-header">
        <span
          className="mj-entry-mood"
          style={{
            color: mood?.color,
            borderColor: mood?.color + "50",
            background: mood?.color + "12",
          }}
        >
          {mood?.emoji} {entry.mood}
        </span>
        <span className="mj-entry-time">{formatTime(entry.ts)}</span>
        <button className="mj-delete" onClick={() => onDelete(entry.id)}>
          ✕
        </button>
      </div>
      <p className="mj-entry-text">{entry.text}</p>
      <p className="mj-entry-date">{formatDate(entry.ts)}</p>
    </div>
  );
}
