import { MOODS } from "../constants";

// StatsBar — shows total entries, top mood, and days journaled
export default function StatsBar({ entries }) {
  const moodCounts = {};
  MOODS.forEach((m) => {
    moodCounts[m.label] = entries.filter((e) => e.mood === m.label).length;
  });

  const topMood = MOODS.reduce((a, b) =>
    moodCounts[a.label] >= moodCounts[b.label] ? a : b
  );

  const uniqueDays = new Set(
    entries.map((e) => new Date(e.ts).toDateString())
  ).size;

  return (
    <div className="mj-stats">
      <div className="mj-stat">
        <div className="mj-stat-num">{entries.length}</div>
        <div className="mj-stat-label">Entries</div>
      </div>
      <div className="mj-stat">
        <div className="mj-stat-num">{topMood.emoji}</div>
        <div className="mj-stat-label">Top mood</div>
      </div>
      <div className="mj-stat">
        <div className="mj-stat-num">{uniqueDays}</div>
        <div className="mj-stat-label">Days</div>
      </div>
    </div>
  );
}
