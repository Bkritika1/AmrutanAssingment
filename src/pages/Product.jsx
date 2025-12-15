

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import AppBanner from "../components/AppBanner";
import ExpertSlider from "../components/ExpertSlider";
import ProductSection from "../components/ProductSection";
import ReviewsSection from "../components/ReviewsSection";
// import "./Product.css";

export default function Product() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  const [selectedImg, setSelectedImg] = useState(product?.image);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) setSelectedImg(product.image);
    document.title = product ? product.name : "Product";
  }, [product]);

  if (!product) return <div className="not-found">Product not found</div>;

  return (
   <>
    <div className="product-page">

      {/* MAIN GRID */}
      <div className="product-flex">

        {/* LEFT IMAGES */}
        <div className="left-block">

          <img src={selectedImg} alt="" className="main-img" />

          <div className="thumb-row">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                className={`thumb ${selectedImg === img ? "active" : ""}`}
                onClick={() => setSelectedImg(img)}
              />
            ))}
          </div>
        </div>
<div className="right-side">
   <div className="right-block">

  <h2 className="p-title">
    Amrutam Kuntal Care Hair Spa | Do-it yourself Hair Treatment
  </h2>

  <div className="rating-box">
    <div className="stars">⭐⭐⭐⭐⭐</div>
    <span className="review-count">(52 reviews)</span>
  </div>

  <div className="price-box">₹649</div>

  <div className="size-row">
    <button className="size-btn">200 ml</button>
    <button className="size-btn">400 ml</button>
  </div>

  <div className="cart-row">
    <div className="qty-box">
      <button onClick={() => qty > 1 && setQty(qty - 1)}>-</button>
      <span>{qty}</span>
      <button onClick={() => setQty(qty + 1)}>+</button>
    </div>
    <button className="cart-btn">Add to cart</button>
  </div>

  <div className="desc-box">
   Amrutam's Kuntal Care Do-It-Yourself Hair Spa is an ayurvedic marvel filled to the brim with revitalizing herbs and essential oils like Eucalyptus oil, Triphala, Balchhad and Bhringraj.
These Ayurvedic ingredients when fused together make a potent dollop that nourishes dry and frizzy hair making it soft and bouncy!

This spa treatment revitalizes the roots, promotes growth, provides shine, coats hair with a moisturizing layer and is the best stress reliever!
It's time to bring spa home and unwind.
  </div>

</div>


      {/* PRODUCT HIGHLIGHTS */}
     <section className="section">
  <h3>Product Highlights</h3>

  <div className="hl-row">

    <div className="hl-card">
      Helps with dry, frizzy hair
    </div>

    <div className="hl-card">
      Relaxes the scalp, improves hair health
    </div>

    <div className="hl-card">
      Makes the hair smooth and shiny
    </div>

    <div className="hl-card">
      Reduces hairfall, repairs damaged hair
    </div>

  </div>
</section>
 {/* <section className="section">
  <div className="sec-top">
    <h3>Key Ingredients</h3>
    <span className="view-all">View All Ingredients</span>
  </div>

  <div className="ing-grid">

    <div className="ing-card">
      <img src="/image/ingredientimage.png" alt="Shatavari" />
      <div>
        <h4>Shatavari</h4>
        <p>Naturally enhances brain and relieves pain</p>
      </div>
    </div>

    <div className="ing-card">
      <img src="/image/ingredientimage.png" alt="Ashwagandha" />
      <div>
        <h4>Ashwagandha</h4>
        <p>Boosts scalp health and reduces stress</p>
      </div>
    </div>

    <div className="ing-card">
      <img src="/image/ingredientimage.png" alt="Bhringraj" />
      <div>
        <h4>Bhringraj</h4>
        <p>Improves hair growth and thickness</p>
      </div>
    </div>

    <div className="ing-card">
      <img src="/image/ingredientimage.png"alt="Neem" />
      <div>
        <h4>Neem</h4>
        <p>Cleanses scalp & fights dandruff</p>
      </div>
    </div>

  </div>
</section> */}

<section className="section">
  <div className="sec-top">
    <h3>Key Ingredients</h3>
    <span className="view-all">View All Ingredients</span>
  </div>

  <div className="ing-grid">
    {product.ingredients.map((ing, i) => (
      <Link
        key={i}
        to={`/ingredient/${ing.slug}`}
        className="ing-card"
      >
        <img src={ing.image} alt={ing.name} />

        <div>
          <h4>{ing.name}</h4>
          <p>{ing.short}</p>
        </div>
      </Link>
    ))}
  </div>
</section>

  {/* How To Use */}
  <section className="info-box">
    <h2 className="info-title">How to use</h2>

    <div className="info-content">
      Mix one or two tablespoons of Herbal Child Care Malt with milk or
      100–200ml warm water and then consume twice a day or consult
      our Ayurvedic Expert to find the right Ayurvedic recipe for you.
    </div>
  </section>

 {/* General Instructions */}
  <section className="info-box">
    <h3 className="info-title">General Instructions</h3>

    <div className="info-content">
      Store in a cool and dry place away from direct sunlight.
      Not advisable for diabetic patients.
    </div>
  </section>

   {/* Commonly Asked Questions */}
  <section className="info-box">
    <h2 className="info-title">Commonly Asked Questions</h2>

    {/* Q1 */}
    <div className="faq-card">
      <p className="faq-question">
        Who should be using Amrutam Child Care Malt | Herbal Supplement for Child Care
      </p>
      <p className="faq-answer">
        This product is ideal for growing babies and kids to nurture their health
        in a holistic manner.
      </p>
    </div>

    {/* Q2 */}
    <div className="faq-card">
      <p className="faq-question">
        Why choose Amrutam Child Care Malt | Herbal Supplement for Child Care
      </p>

      <p className="faq-answer">
        Amrutam's Child Care Malt helps improve immunity and is useful in enhancing
        vitality and vigor in children.
        <br /><br />
        This 100% natural Ayurvedic jam is extremely effective in fighting chronic diseases.
        <br /><br />
        Giving your little one Amrutam's Child Care Malt daily will help them improve their
        appetite and digestion.
        <br /><br />
        It is useful in treating anemia, general debility and maintaining a healthy weight.
        <br /><br />
        100% Natural and Ayurvedic  
        <br />
        PETA certified cruelty-free  
        <br />
        Hand-picked and ethically sourced ingredients  
        <br />
        AYUSH certified and US FDA approved
      </p>
    </div>
  </section>


</div>
        
 

      </div>


    
   

 

 
    </div>
    <ReviewsSection/>
     <ProductSection title="" products={products} />
  <ExpertSlider/>
  <AppBanner/>
   </>

  );
}
