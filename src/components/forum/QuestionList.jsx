import QuestionCard from "./QuestionCard";


export default function QuestionList({ questions = [] }) {
return (
<div className="question-list">
{questions.map((q) => (
<QuestionCard key={q.id} data={q} />
))}
</div>
);
}