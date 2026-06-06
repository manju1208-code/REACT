import { useState } from "react";
import StatsBar from "./StatsBar";
import FilterBar from "./FilterBar";
import EntryCard from "./EntryCard";

// EntryList — stats, filter bar, and the list of entry cards
export default function EntryList({ entries, onDelete }) {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? entries : entries.filter((e) => e.mood === filter);

  return (
    <>
      <StatsBar entries={entries} />
      <FilterBar active={filter} onChange={setFilter} />

      {filtered.length === 0 ? (
        <div className="mj-empty">
          <div className="mj-empty-icon">🌫</div>
          No entries for this mood yet.
        </div>
      ) : (
        filtered.map((entry) => (
          <EntryCard key={entry.id} entry={entry} onDelete={onDelete} />
        ))
      )}
    </>
  );
}
