import React from "react";
import "./ExpertSlider.css";

export default function ExpertSlider() {
  const experts = [
    {
      name: "Dr. Vaishali Sharma",
      degree: "Ayurveda Practitioner (BAMS, MD)",
      experience: "25 years of experience",
      specialty: "Skin Specialist",
      rating: "4.5",
      image: "/image/expertimage.png" // static image
    },
    {
      name: "Dr. Vaishali Sharma",
      degree: "Ayurveda Practitioner (BAMS, MD)",
      experience: "25 years of experience",
      specialty: "Skin Specialist",
      rating: "4.5",
      image: "/image/expertimage.png"
    },
    {
      name: "Dr. Vaishali Sharma",
      degree: "Ayurveda Practitioner (BAMS, MD)",
      experience: "25 years of experience",
      specialty: "Skin Specialist",
      rating: "4.5",
      image: "/image/expertimage.png"
    },
  ];

  return (
    <section className="experts-section">
      <h2 className="experts-title">Meet our Experts</h2>

      <div className="slider-wrapper">

        <button className="arrow-btn left-arrow">←</button>

        <div className="experts-slider">
          {experts.map((expert, i) => (
            <div className="expert-card" key={i}>
              <img src={expert.image} alt="" className="expert-img" />

              <div className="rating-badge">
                ⭐ {expert.rating}
              </div>

              <h3 className="expert-name">{expert.name}</h3>
              <p className="expert-degree">{expert.degree}</p>

              <p className="expert-exp">
                🕒 {expert.experience}
              </p>

              <p className="expert-special">
                🌿 {expert.specialty}
              </p>

              <button className="session-btn">Book a session</button>
            </div>
          ))}
        </div>

        <button className="arrow-btn right-arrow">→</button>
      </div>

      <div className="dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>

      <button className="more-btn">
        Find more experts →
      </button>
    </section>
  );
}
