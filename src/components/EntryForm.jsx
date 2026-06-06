import { useRef, useState } from "react";
import MoodPicker from "./MoodPicker";
import { MAX_CHARS } from "../constants";

// EntryForm — mood picker + textarea + submit button
export default function EntryForm({ onAdd, onMoodChange }) {
  const [mood, setMood] = useState(null);

  const handleMoodSelect = (label) => {
    setMood(label);
    onMoodChange?.(label);
  };
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const textRef = useRef(null);

  const canSubmit = mood && text.trim().length > 0;

  const handleSubmit = () => {
    if (!canSubmit) return;
    onAdd(mood, text);
    setMood(null);
    onMoodChange?.(null);
    setText("");
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
    textRef.current?.focus();
  };

  return (
    <>
      <MoodPicker selected={mood} onSelect={handleMoodSelect} />

      <p className="mj-section-label">Write it out</p>
      <div className="mj-textarea-wrap">
        <textarea
          ref={textRef}
          className="mj-textarea"
          placeholder="Something on your mind… a thought, a moment, a feeling."
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
          rows={5}
        />
        <span className="mj-charcount">
          {text.length} / {MAX_CHARS}
        </span>
      </div>

      <button className="mj-submit" onClick={handleSubmit} disabled={!canSubmit}>
        <span>{saved ? "✓ Saved" : "→ Log Entry"}</span>
      </button>
    </>
  );
}
