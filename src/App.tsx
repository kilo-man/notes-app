import { useState } from "react";
import type { View } from "./types";
import { useNotes } from "./hooks/useNotes";
import { useTheme } from "./theme/ThemeContext";
import NoteEditor from "./components/NoteEditor";
import NoteCard from "./components/NoteCard";

const views: View[] = ["all", "pinned", "archived"];
const empty: Record<View, string> = {
  all: "No notes yet. Write one above.",
  pinned: "Nothing pinned. Press Pin on a note.",
  archived: "Nothing archived.",
};

export default function App() {
  const notes = useNotes();
  const { theme, toggleTheme } = useTheme();
  const [view, setView] = useState<View>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = notes.find(selectedId);
  const visible = notes.filter(view);

  return (
    <main>
      <header className="app-header">
      <img src={`${import.meta.env.BASE_URL}notes.png`} alt="Notes Logo" width={64} height={64} />
      <h1>Notes</h1>
      </header>
      <button onClick={toggleTheme}>Switch to {theme === "light" ? "dark" : "light"} theme</button>
      <NoteEditor
        key={selected?.id ?? "new"}
        note={selected}
        onSave={(title, body) => {
          if (selected) notes.update(selected.id, title, body);
          else notes.add(title, body);
          setSelectedId(null);
        }}
        onCancel={() => setSelectedId(null)}
      />
      <nav>
        {views.map((v) => (
          <button key={v} aria-pressed={v === view} onClick={() => setView(v)}>{v}</button>
        ))}
      </nav>
      {visible.length === 0 && <p>{empty[view]}</p>}
      <ul>
        {visible.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={() => setSelectedId(note.id)}
            onPin={() => notes.togglePin(note)}
            onArchive={() => notes.toggleArchive(note)}
            onDelete={() => notes.remove(note.id)}
          />
        ))}
      </ul>
    </main>
  );
}
