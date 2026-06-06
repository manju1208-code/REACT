import { MOODS } from "../constants";

const FILTERS = ["All", ...MOODS.map((m) => m.label)];

// FilterBar — tabs to filter entries by mood
export default function FilterBar({ active, onChange }) {
  return (
    <div className="mj-filter">
      {FILTERS.map((f) => {
        const mood = MOODS.find((m) => m.label === f);
        return (
          <button
            key={f}
            className={`mj-filter-btn${active === f ? " active" : ""}`}
            onClick={() => onChange(f)}
          >
            {mood ? `${mood.emoji} ${f}` : "All"}
          </button>
        );
      })}
    </div>
  );
}
