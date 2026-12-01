import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function NoteCard({content}) {
  const [loading, setLoading] = useState(false);

  const [summary, updateSummary] = useState("");

  async function handleSumarize() {
    setLoading(true);
    const response = await fetch(`${API_URL}/notes/summary`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content })})
    const data = await response.json();
    updateSummary(data.content);
    setLoading(false);
  }

  
  return (
    <>
      <h1>{content}</h1>
      <button disabled={loading} onClick={handleSumarize}>{loading? "loading" : "summary"}</button>
      {summary && <h1>{summary}</h1>}

    </>

  );
}

export default NoteCard;