import { MOODS } from "../constants";

// MoodPicker — renders the row of mood buttons
export default function MoodPicker({ selected, onSelect }) {
  return (
    <>
      <p className="mj-section-label">Pick a mood</p>
      <div className="mj-moods">
        {MOODS.map((m) => {
          const isActive = selected === m.label;
          return (
            <button
              key={m.label}
              className={`mj-mood-btn${isActive ? " active" : ""}`}
              style={
                isActive
                  ? {
                      background: m.color + "18",
                      borderColor: m.color,
                      color: m.color,
                      "--mood-glow": m.glow,
                    }
                  : {}
              }
              onClick={() => onSelect(m.label)}
            >
              <span className="mj-mood-emoji">{m.emoji}</span>
              {m.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
