import React from "react";
import "./ReviewsSection.css";

export default function ReviewsSection() {
  return (
    <section className="reviews-wrapper">

      <h2 className="reviews-heading">Reviews and Ratings</h2>

      <div className="ratings">
        {/* Top Ratings Box */}
      <div className="rating-summary">
        <h1 className="rating-number">5.0</h1>

        <div className="rating-stars">
          ★★★★★
        </div>

        <p className="rating-based">Based on 20 reviews</p>
      </div>

      {/* Buttons */}
      <div className="reviews-buttons">
        <button className="reviews-btn see-more">See More Reviews</button>
        <button className="reviews-btn write-review">Write a review</button>
      </div>
      </div>

      {/* Review Card 1 */}
      <div className="review-card">
        <div className="avatar">SJ</div>

        <div className="review-content">
          <p className="review-text">
            Might be bit early to confirm but yes I can see noticeable difference in my hairfall.
            will write again after using it for longer periods
          </p>

          <div className="review-meta">
            <span className="review-name">Sabarinath J</span>
            <span className="review-date">• 20 January 2023</span>

            <span className="review-stars">★★★★★</span>
          </div>
        </div>
      </div>

      {/* Review Card 2 */}
      <div className="review-card">
        <div className="avatar">SJ</div>

        <div className="review-content">
          <p className="review-text">
            Might be bit early to confirm but yes I can see noticeable difference in my hairfall.
            will write again after using it for longer periods
          </p>

          <div className="review-meta">
            <span className="review-name">Sabarinath J</span>
            <span className="review-date">• 20 January 2023</span>

            <span className="review-stars">★★★★★</span>
          </div>
        </div>
      </div>

    </section>
  );
}
