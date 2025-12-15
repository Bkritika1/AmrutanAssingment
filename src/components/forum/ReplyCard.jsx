
export default function ReplyCard({ reply }) {
return (
<div className="reply-card">
<img src={reply.avatar} alt="" />
<div className="reply-body">
<div className="reply-head">
<strong>{reply.name}</strong>
<span>{reply.time}</span>
</div>
<p>{reply.text}</p>
<div className="reply-actions">
<span>💚 2</span>
<span>💬 2</span>
</div>
</div>
<span className="dots">⋮</span>
</div>
);
}