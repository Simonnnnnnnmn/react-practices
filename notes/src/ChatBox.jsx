import { useState } from "react"

const API_URL = import.meta.env.VITE_API_URL;

function ChatBox({onNotesChanged}) {
    const [messages, updateMessages] = useState([]);
    const [txt, setTxt] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSend(event) {
        event.preventDefault();
        setLoading(true);
        updateMessages(prev => [...prev, {
            id: crypto.randomUUID(),
            category: "user",
            content: txt
        }])

        try{
            const response = await fetch(`${API_URL}/assistant`, {
                            method: 'POST',
                            headers: {
                            'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({message: txt}),
                        });

            const data = await response.json();

            updateMessages(prev => [...prev, {
            id: crypto.randomUUID(),
            category: "ai",
            content: data.content
            }])
        }
        catch (error) {
            updateMessages(prev => [...prev, {
            id: crypto.randomUUID(),
            category: "ai",
            content: "Something went wrong"
            }])
        }
        finally {
            onNotesChanged();
            setLoading(false);
        }
    }


    return <div className="chat-window">
        <h1 className="chat-header">AI-Assistant</h1>
        <div className="chat-messages">
        {
            messages.map((message) => {
                return <div key={message.index}
                            className={`message-${message.category}`}>
                    {message.content}
                </div>
            })
        }
        </div>

        {loading && <div>"thinking"</div>}
        <form className="ai-input" onSubmit={handleSend}>
            <input 
            value={txt}
            onChange={event => setTxt(event.target.value)}
            placeholder="Enter something here"/>
            <button type="submit">Submit</button>
        </form>
    </div>;


}

export default ChatBox