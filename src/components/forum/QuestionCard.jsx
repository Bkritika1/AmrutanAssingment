
import ReplyCard from "./ReplyCard";


export default function QuestionCard({ data }) {
return (
<div className="question-card">
<div className="question-header">
<div className="user-info">
<img src={data.avatar} alt="" />
<div>
<strong>{data.user}</strong>
<span>{data.time}</span>
</div>
</div>
<span className="dots">⋮</span>
</div>


<h4>Question: {data.title}</h4>
<p className="desc">{data.description}</p>


<div className="reply-info">
<span>Replies · {data.replies} reply</span>
<span className="view">View All {data.replies} Replies</span>
</div>


<ReplyCard reply={data.reply} />


<div className="actions">
<span>♡ {data.likes} Likes</span>
<span>💬 {data.replies} Reply</span>
<span>🔖 3 Saves</span>
</div>
</div>
);
}