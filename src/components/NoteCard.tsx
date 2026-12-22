import { useState } from "react";
import type { Note } from "../types";

type Props = { note: Note; onEdit: () => void; onPin: () => void; onArchive: () => void; onDelete: () => void };

export default function NoteCard({ note, onEdit, onPin, onArchive, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false);
  return (
    <li className="card">
      <h2>{note.title}</h2>
      <p style={{ whiteSpace: "pre-wrap" }}>{note.body}</p>
      <button onClick={onEdit}>Edit</button>
      <button onClick={onPin}>{note.pinned ? "Unpin" : "Pin"}</button>
      <button onClick={onArchive}>{note.archived ? "Unarchive" : "Archive"}</button>
      {confirming ? (
        <>
          <button onClick={onDelete}>Confirm delete</button>
          <button onClick={() => setConfirming(false)}>Keep</button>
        </>
      ) : (
        <button onClick={() => setConfirming(true)}>Delete</button>
      )}
    </li>
  );
}
