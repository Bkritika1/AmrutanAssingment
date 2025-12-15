
import React, { useEffect, useState } from "react";
import ForumHeader from "../components/forum/ForumHeader";
import QuestionTabs from "../components/forum/QuestionTabs";
import QuestionList from "../components/forum/QuestionList";
import "./Forum.css";


export default function ForumPage() {
useEffect(() => {
document.title = "Forum — Amrutam";
}, []);


const [questions] = useState([
{
id: 1,
user: "Anonymous",
avatar: "/image/user.png",
time: "5 days ago",
title: "Can Ayurveda help with stress and mental health issues?",
description:
"Explores the potential benefits of traditional Ayurvedic practices in managing stress and improving mental well-being, examining holistic approaches like herbal remedies, meditation, and lifestyle adjustments.",
likes: 23,
replies: 10,
reply: {
name: "Dr. Mathew Adams",
avatar: "/image/doctor.png",
time: "5 days ago",
text:
"Ayurveda offers holistic approaches like herbal remedies, lifestyle adjustments, and relaxation techniques to alleviate stress and support mental well-being. It emphasizes personalized care and natural methods to address the root causes of mental health challenges, promoting balance and harmony in mind and body."
}
}
]);


return (
<div className="forum-page">
<ForumHeader />
<div className="forum-container">
<QuestionTabs />
<QuestionList questions={questions} />
</div>
</div>
);
}