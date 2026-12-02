import { useState, useEffect } from "react";
import "./App.css";
import NoteDisplay from "./NoteDisplay";
import NoteInput from "./NoteInput";
import ChatWidget from "./ChatWidget";
import NoteDetail from "./NoteDetail";
const API_URL = import.meta.env.VITE_API_URL;


function App() {
  const [text, setText] = useState("");
  const [notes, updateNotes] = useState([]);
  const [open, setOpen] = useState(null);
  
  async function loadNotes() {
    const response = await fetch(`${API_URL}/notes`);
    const data = await response.json();
    updateNotes(data);
  }
  useEffect(() => {

    loadNotes();
  }, [])

  async function handleSubmit(event) {
    event.preventDefault();
    if (text.trim() === "") return;

    const response = await fetch(`${API_URL}/notes`, {
      method: "POST",
      headers: {
          'Content-Type': 'application/json',
        },
      body: JSON.stringify({ content: text }),
    });

    const note = await response.json();

    updateNotes(prevNotes => [...prevNotes, note]);
  }

  async function clearNotes() {
    try {
      const response = await fetch(`${API_URL}/notes`, {
        method: "DELETE"
      })
      if (!response.ok) throw new error("Fail to add new notes");
      updateNotes([]);
    }
    catch (error) {
      alert("Unable to delete notes");
    }
  }

  async function deleteNote(id) {
    try {
      const response = await fetch(`${API_URL}/notes/${id}`, {method:"DELETE"});
      if (!response.ok) {
        throw new error("Unable to delete note")
      }
      updateNotes(prevNotes => prevNotes.filter(note => note.id != id));
    }
    catch (error) {
      alert("Could not delete note");
    }
  }

  const note = notes.find(note => note.id === open);


  return (
    <main className="app">
      {note ? <NoteDetail onBack={() => setOpen(null)} note={note}/> : 
      <>
    <section className="header">
      <h1>My Notes</h1>
      <button onClick={clearNotes}>Clear</button>
    </section>
    <section > 
      <NoteInput 
        handleSubmit={handleSubmit}
        text={text}
        setText={setText}
      />
      </section>
      <section className="NoteDisplay">
      <NoteDisplay
        notes={notes}
        onOpenNote={setOpen}
        onDeleteNote={deleteNote}
      />
      </section>
      </>
      }
      <ChatWidget onNoteChanged={loadNotes}/>
      
    </main>
  )
}

export default App;