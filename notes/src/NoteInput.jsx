

function NoteInput({handleSubmit, text, setText}) {
    return (
    <section >

        <form onSubmit={handleSubmit} className="noteinput">
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Enter your note"
              />
              <button type="submit">Submit</button>
        </form>
            
    </section>
    )
}

export default NoteInput;