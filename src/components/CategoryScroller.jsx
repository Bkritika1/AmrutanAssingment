


import React, { useRef } from "react";
import "./CategoryScroller.css";

export default function CategoryScroller() {
  const scrollRef = useRef(null);

  const categories = [
    { name: "All", img: "/image/All.svg" },
    { name: "Hair", img: "/image/Hair.svg" },
    { name: "Skin", img: "/image/skin.svg" },
    { name: "Digestion", img: "/image/Stomach.svg" },
    { name: "Bones", img: "/image/Bones.svg" },
    { name: "Immunity", img: "/image/Immunity.svg" },
    { name: "More", img: "/image/hair care.svg" },
    
  ];

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div className="category-scroller">
      <div className="category-inner" ref={scrollRef}>
        {categories.map((cat) => (
          <div className="cat-item" key={cat.name}>
            <div className="cat-img-wrapper">
              <img src={cat.img} className="cat-img" alt={cat.name} />
            </div>
            <p className="cat-text">{cat.name}</p>
          </div>
        ))}
      </div>

    
    </div>
  );
}
