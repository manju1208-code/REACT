import { useState, useEffect } from "react";
import { STORAGE_KEY } from "../constants";

// Custom hook: manages journal entries with localStorage persistence
export function useEntries() {
  const [entries, setEntries] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  // Persist to localStorage whenever entries change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = (mood, text) => {
    const entry = { id: Date.now(), mood, text: text.trim(), ts: Date.now() };
    setEntries((prev) => [entry, ...prev]);
  };

  const deleteEntry = (id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  return { entries, addEntry, deleteEntry };
}
