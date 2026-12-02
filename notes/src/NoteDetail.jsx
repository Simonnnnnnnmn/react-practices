import NoteCard from "./NoteCard"

function NoteDetail({note, onBack}) {
    return (
    <article className="note">
        <button onClick={onBack} className="backBtn">← My Notes</button>
        <NoteCard 
        key={note.id}
        content={note.content}
    />

    </article>
    )
}

export default NoteDetail