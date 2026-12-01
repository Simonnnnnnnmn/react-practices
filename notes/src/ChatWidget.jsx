import { useState } from "react";
import { X, MessagesSquare } from 'lucide-react';
import ChatBox from "./ChatBox";

function ChatWidget({onNoteChanged}) {
    const [open, toggleOpen] = useState(false);

    return (
        <div className="widget">
            {
                open && <ChatBox onNotesChanged={onNoteChanged}/>
            }

            <button className="widget-btn"
            onClick={()=>toggleOpen(prev => !prev)}>
                {open?   <X />: <MessagesSquare />}
            </button>

        </div>
    )

}

export default ChatWidget