import type { Note, View } from "../types";
import { useLocalStorage } from "./useLocalStorage";

export function useNotes() {
  const [notes, setNotes] = useLocalStorage<Note[]>("notes:v1", [], Array.isArray);

  function change(id: string, patch: Partial<Note>) {
    setNotes((old) => old.map((n) => (n.id === id ? { ...n, ...patch } : n)));
  }

  return {
    add(title: string, body: string) {
      const now = new Date().toISOString();
      const note: Note = { id: crypto.randomUUID(), title, body, pinned: false, archived: false, createdAt: now, updatedAt: now };
      setNotes((old) => [note, ...old]);
    },
    update(id: string, title: string, body: string) {
      change(id, { title, body, updatedAt: new Date().toISOString() });
    },
    remove(id: string) {
      setNotes((old) => old.filter((n) => n.id !== id));
    },
    togglePin(note: Note) {
      change(note.id, { pinned: !note.pinned });
    },
    toggleArchive(note: Note) {
      change(note.id, { archived: !note.archived });
    },
    filter(view: View) {
      if (view === "archived") return notes.filter((n) => n.archived);
      return notes.filter((n) => !n.archived && (view === "all" || n.pinned));
    },
    find(id: string | null) {
      return notes.find((n) => n.id === id);
    },
  };
}
