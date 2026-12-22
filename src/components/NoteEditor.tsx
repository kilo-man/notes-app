import { useState, type FormEvent } from "react";
import type { Note } from "../types";

type Props = { note?: Note; onSave: (title: string, body: string) => void; onCancel: () => void };

export default function NoteEditor({ note, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(note?.title ?? "");
  const [body, setBody] = useState(note?.body ?? "");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;
    onSave(title.trim(), body);
    setTitle("");
    setBody("");
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <label>Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>Body
        <textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} />
      </label>
      <button disabled={!title.trim()}>{note ? "Save changes" : "Add note"}</button>
      {note && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
