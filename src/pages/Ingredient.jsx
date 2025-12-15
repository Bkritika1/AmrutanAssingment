



import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ingredientData } from "../data/ingredientData";
import "./Ingredient.css";

export default function Ingredient() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const info = ingredientData[slug];

  useEffect(() => {
    document.title = info ? info.name : "Ingredient";
  }, [info]);

  if (!info) return <div className="page-container">Ingredient not found</div>;

  return (
    <div className="ingredient-page">
      <div className="ingredient-container">

        {/* BACK BUTTON */}
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        {/* TOP SECTION */}
        <div className="ingredient-top">

          {/* LEFT IMAGE */}
          <div className="ingredient-image-box">
            <img src="/image/ingredientimage.png" alt='ing' />
          </div>

          {/* RIGHT CONTENT */}
          <div className="ingredient-content">
            <h1 className="ingredient-title">{info.name}</h1>
            <h2 className="ingredient-subtitle">{info.subtitle}</h2>

            <p className="ingredient-desc">{info.description}</p>

            <h3 className="why-title">
              Why {info.name.split(" ")[0]} ?
            </h3>

            <ul className="why-list">
              {info.why.map((item, i) => (
                <li key={i}>
                  <span className="check">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== LOWER RIGHT ALIGNED SECTION ===== */}
        <div className="ingredient-bottom">

          {/* EMPTY LEFT (image width ke barabar) */}
          <div className="ingredient-spacer"></div>

          {/* RIGHT SIDE CONTENT */}
          <div className="ingredient-right">

            {/* PRAKRITI IMPACT */}
            <section className="prakriti-section">
              <h3 className="section-title">Prakriti Impact</h3>

              <div className="prakriti-row">
                <div className="prakriti-card">
                  <img src="/image/vata.png" alt="Vata" />
                  <p>Vata Balanced</p>
                </div>

                <div className="prakriti-card">
                  <img src="/image/kalpa.png" alt="Kapha" />
                  <p>Kapha Balanced</p>
                </div>

                <div className="prakriti-card">
                  <img src="/image/ved.png" alt="Pitta" />
                  <p>Pitta Unbalanced</p>
                </div>
              </div>
            </section>

            {/* BENEFITS */}
            <section className="benefits-section">
              <h3 className="section-title">Benefits</h3>

              <div className="benefits-grid">
                {[
                  { icon: "/icons/brain.png", text: "Calms The Nervous System And Reduces Anxiety." },
                  { icon: "/icons/scale.png", text: "Reduces Cholesterol And Supports Weight Loss." },
                  { icon: "/icons/drop.png", text: "Manages Diabetes By Lowering Blood Sugar Levels." },
                  { icon: "/icons/piles.png", text: "Beneficial In Hemorrhoids Of Vata Origin." },
                  { icon: "/icons/stomach.png", text: "Improves Digestion And Boosts Metabolism." },
                  { icon: "/icons/heart.png", text: "Prevents Deposits In Arteries, Supporting Heart Health." },
                  { icon: "/icons/skin.png", text: "Treats Skin Conditions Like Acne And Dermatitis." },
                  { icon: "/icons/healing.png", text: "Speeds Up Wound Healing And Promotes New Skin Growth." }
                ].map((item, i) => (
                  <div className="benefit-card" key={i}>
                    <img src={item.icon} alt="" />
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* AYURVEDIC PROPERTIES */}
            <section className="ayurvedic-section">
              <h3 className="section-title">Ayurvedic Properties</h3>

              <div className="ayurvedic-row">
                <div className="ayurvedic-item">
                  <img src="/icons/rasa.png" alt="" />
                  <h4>Rasa</h4>
                  <p>Katu (Pungent)</p>
                </div>

                <div className="ayurvedic-item">
                  <img src="/icons/virya.png" alt="" />
                  <h4>Veerya</h4>
                  <p>Ushna (Hot)</p>
                </div>

                <div className="ayurvedic-item">
                  <img src="/icons/guna.png" alt="" />
                  <h4>Guna</h4>
                  <p>Laghu, Tikshna</p>
                </div>

                <div className="ayurvedic-item">
                  <img src="/icons/vipaka.png" alt="" />
                  <h4>Vipaka</h4>
                  <p>Katu</p>
                </div>
              </div>
            </section>
<section className="extra-section">
  <h3 className="section-title">Important formulations</h3>

  <div className="icon-row">
    {[
      "Chitrak Haritaki",
      "Chitrakadi Vati",
      "Kalyanagulam",
      "Chitrakadi Churna"
    ].map((item, i) => (
      <div className="icon-item" key={i}>
        <img src="/icons/formulation.png" alt="" />
        <p>{item}</p>
      </div>
    ))}
  </div>
</section>

<section className="extra-section">
  <h3 className="section-title">Therapeutic uses</h3>

  <div className="icon-row">
    {[
      "Agnimandya",
      "Grahani Rog",
      "Arsha",
      "Udara Shula",
      "Gudasotha"
    ].map((item, i) => (
      <div className="icon-item circle" key={i}>
        <img src="/icons/therapy.png" alt="" />
        <p>{item}</p>
      </div>
    ))}
  </div>
</section>

<section className="extra-section">
  <h3 className="section-title">Plant parts and its purpose</h3>

  <div className="plant-row">
    <div className="plant-item">
      <img src="/icons/root.png" alt="" />
      <h4>Root</h4>
      <p>Digestion, skin conditions, manage blood sugar level.</p>
    </div>

    <div className="plant-item">
      <img src="/icons/bark.png" alt="" />
      <h4>Root bark</h4>
      <p>Manage obesity, metabolism and assist in weight loss.</p>
    </div>

    <div className="plant-item">
      <img src="/icons/leaves.png" alt="" />
      <h4>Leaves</h4>
      <p>Used externally for skin conditions and wounds.</p>
    </div>
  </div>
</section>

<section className="extra-section">
  <h3 className="section-title">Best combined with</h3>
  <p className="simple-text">
    Pippali, Haritaki, Guggulu, Punarnava, Amla, Giloy
  </p>
</section>

<section className="extra-section">
  <h3 className="section-title">Geographical locations</h3>
  <p className="simple-text">
    It is native to tropical and subtropical regions worldwide,
    including India and Sri Lanka.
  </p>
</section>


          </div>
        </div>
      </div>
    
    </div>
  );
}
