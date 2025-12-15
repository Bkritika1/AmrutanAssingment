import { useState } from "react";


export default function AskQuestionModal({ onClose, onSubmit }) {
const [title, setTitle] = useState("");
const [desc, setDesc] = useState("");


const handleSubmit = () => {
if (!title) return;


onSubmit({
id: Date.now(),
user: "Anonymous",
avatar: "/image/user.png",
time: "Just now",
title,
description: desc,
likes: 0,
replies: 0,
reply: {
name: "Dr. Mathew Adams",
avatar: "/image/doctor.png",
text: "Ayurveda offers holistic approaches..."
}
});
};


return (
<div className="modal-overlay">
<div className="modal">
<h3>Select a Category for Your Question</h3>
<input
placeholder="Ask your question"
value={title}
onChange={e => setTitle(e.target.value)}
/>
<textarea
placeholder="Describe your concern"
value={desc}
onChange={e => setDesc(e.target.value)}
/>
<div className="modal-actions">
<button onClick={onClose}>Cancel</button>
<button onClick={handleSubmit}>Add Concern</button>
</div>
</div>
</div>
);
}