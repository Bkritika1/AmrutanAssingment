// import React from "react";
// import ProductCard from "./ProductCard";
// import "./ProductSection.css";

// export default function ProductSection({ title, products }) {
//   return (
//     <section className="product-section page-container">
//       <h3 className="section-title">{title}</h3>
//       <div className="product-grid">
//         {products.map((p) => (
//           <ProductCard key={p.id} product={p} />
//         ))}
//       </div>
//     </section>
//   );
// }

import React, { useRef } from "react";
import ProductCard from "./ProductCard";
import "./ProductSection.css";

export default function ProductSection({ title, products }) {
  const sliderRef = useRef();

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 350, behavior: "smooth" });
  };

  return (
    <section className="product-section page-container">
      <h3 className="section-title">{title}</h3>

      <div className="slider-wrapper">
        <div className="product-slider" ref={sliderRef}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <button className="arrow right" onClick={scrollRight}>→</button>
      </div>
    </section>
  );
}
