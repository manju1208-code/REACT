import { useState } from "react";
import "./App.css";
import { MOODS } from "./constants";
import { useEntries } from "./hooks/useEntries";
import Header from "./components/Header";
import EntryForm from "./components/EntryForm";
import EntryList from "./components/EntryList";

export default function App() {
  // selectedMood is lifted here so the background orbs can react to it
  const [selectedMood, setSelectedMood] = useState(null);
  const { entries, addEntry, deleteEntry } = useEntries();

  const activeMood = MOODS.find((m) => m.label === selectedMood);

  // Pass mood selection up from EntryForm via a wrapper
  const handleAdd = (mood, text) => {
    addEntry(mood, text);
    setSelectedMood(null);
  };

  return (
    <div className="mj-root">
      {/* Atmospheric background effects */}
      <div className="mj-noise" />
      <div
        className="mj-orb mj-orb1"
        style={{
          background: activeMood ? activeMood.color + "30" : "#c8a8f520",
        }}
      />
      <div
        className="mj-orb mj-orb2"
        style={{
          background: activeMood ? activeMood.color + "20" : "#6b6b9015",
        }}
      />

      <div className="mj-wrap">
        <Header />

        {/* Entry composer */}
        <EntryForm
          onAdd={handleAdd}
          onMoodChange={setSelectedMood}
        />

        {/* Journal entries */}
        {entries.length > 0 ? (
          <>
            <hr className="mj-divider" />
            <p className="mj-section-label">Your journal</p>
            <EntryList entries={entries} onDelete={deleteEntry} />
          </>
        ) : (
          <div style={{ marginTop: 48 }} className="mj-empty">
            <div className="mj-empty-icon">🌱</div>
            Your journal is empty — log your first entry above.
          </div>
        )}
      </div>
    </div>
  );
}
