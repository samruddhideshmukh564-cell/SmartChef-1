import { Tag, CheckCircle2 } from 'lucide-react';
import { OFFERS } from '../data/foods';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function Offers() {
  const { appliedOffer, applyOffer, removeOffer } = useCart();
  const { showToast } = useToast();

  const handleApply = (offer) => {
    const result = applyOffer(offer);
    showToast(result.message, result.ok ? 'success' : 'error');
  };

  return (
    <section id="offers" className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">
            <Tag size={14} /> Exclusive Savings
          </span>
          <h2 className="section-title">Special Deals Just for You!</h2>
          <p className="section-subtitle">
            Apply an offer directly to your demo cart and enjoy instant savings.
          </p>
        </div>

        <div className="offers-grid">
          {OFFERS.map((offer) => {
            const isApplied = appliedOffer?.id === offer.id;
            return (
              <article key={offer.id} className="offer-card">
                <div className="offer-img-wrap">
                  <img src={offer.image} alt={offer.title} loading="lazy" />
                  <span className="offer-badge">{offer.badge}</span>
                </div>

                <div className="offer-body">
                  <div>
                    <span className="offer-code">CODE: {offer.code}</span>
                    <h3 style={{ fontSize: '1.2rem', margin: '10px 0 8px' }}>
                      {offer.title}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {offer.description}
                    </p>
                  </div>

                  {isApplied ? (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        removeOffer();
                        showToast(`Removed offer ${offer.code}`, 'info');
                      }}
                    >
                      <CheckCircle2 size={16} /> Applied (Click to Remove)
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleApply(offer)}
                    >
                      Apply Offer
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
