import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../data/foods';

export default function Reviews() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Customer Love</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">
            Sample testimonials showcasing the Food Explorer experience.
          </p>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((item) => (
            <article key={item.id} className="review-card">
              <div className="review-header">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="review-avatar"
                  loading="lazy"
                />
                <div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>
                    {item.name}
                  </h3>
                  <div className="review-stars" aria-label={`${item.rating} stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="#F59E0B" color="#F59E0B" />
                    ))}
                  </div>
                </div>
                <Quote
                  size={24}
                  color="var(--primary)"
                  style={{ marginLeft: 'auto', opacity: 0.4 }}
                />
              </div>

              <p className="review-text">"{item.review}"</p>
              <span className="sample-tag">Sample Testimonial</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
