// import React from "react";
// import { Link } from "react-router-dom";
// import "./ProductCard.css";

// export default function ProductCard({ product }) {
//   return (
//     <article className="product-card">
//       <Link to={`/product/${product.id}`} className="img-wrap" aria-label={product.name}>
//         <img src={product.image} alt={product.name} />
//       </Link>

//       <div className="card-body">
//         <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
//         <div className="meta">
//           <span className="price">₹{product.price}</span>
//           <div className="rating">
//             <span>★ {product.rating}</span>
//             <small>({product.reviews})</small>
//           </div>
//           <button className="add-small" aria-label="add to cart">＋</button>
//         </div>
//       </div>
//     </article>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">

      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} className="product-img" />
      </Link>

      <Link to={`/product/${product.id}`} className="product-name">
        {product.name}
      </Link>

      <p className="product-price">
        ₹{product.price}.00 <span className="dot">·</span> {product.size}
      </p>

      <div className="meta-row">
        <div className="rating-row">
          <span className="stars">{"★".repeat(Math.round(product.rating))}</span>
          <span className="reviews">({product.reviews})</span>
        </div>

        <button className="add-btn">+</button>
      </div>

    </article>
  );
}
