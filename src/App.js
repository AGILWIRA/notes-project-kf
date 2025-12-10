import { useState } from "react";
import "./index.css";

export default function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      content: "This is my first note!"
    }
  ]);

  const [inputNote, setInputNote] = useState("");

  function handleInputChange(event) {
    setInputNote(event.target.value);
  }

  function handleAddNote(e) {
    e.preventDefault();

    if (inputNote.trim() === "") return;

    const newNote = {
      id: Date.now(),
      content: inputNote
    };

    setNotes([...notes, newNote]);
    setInputNote("");
  }

  function handleDeleteNote(id) {
    setNotes(notes.filter(note => note.id !== id));
  }

  return (
    <>
    <div className="App">
      <h1>Notes</h1>
      <p>This is a simple notes application.</p>
      <form className="note-input" onSubmit={handleAddNote}>
        <input type="text" placeholder="Enter your note here" value={inputNote} onChange={handleInputChange}/>
        <button>Add Note</button>
      </form>
      <ul className="notes-list">
        {notes.map((note) => (
          <li key={note.id} className="note-item">
            {note.content}
            <button className="delete-button" onClick={() => handleDeleteNote(note.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}