import NoteCard from "./NoteCard";

function NoteDisplay({notes, onDeleteNote, onOpenNote}) {
    return (
        <>
        {
            notes.map((note) => {
                return (<article className="note" key={note.id}>
                    <button onClick={() => onOpenNote(note.id)}>
                        {note.content.length > 120 ? note.content.slice(0, 120) + "..." : note.content}
                    </button>
                    <button onClick={() => onDeleteNote(note.id)}>Delete</button>
                </article>
            )})
            
        }
        </>
    )
}

export default NoteDisplay;