import { useState } from 'react';
import { X, Star, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function FoodDetails({ food, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  if (!food) return null;

  const handleAdd = () => {
    addToCart(food, quantity);
    showToast(`Added ${quantity} x ${food.name} to cart!`, 'success');
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${food.name} details`}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="food-modal-grid">
          <div className="food-modal-img">
            <img src={food.image} alt={food.name} />
          </div>

          <div className="food-modal-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="section-tag" style={{ marginBottom: 0 }}>
                {food.category}
              </span>
              <span
                className={`diet-badge ${food.isVeg ? 'diet-veg' : 'diet-nonveg'}`}
              >
                <span className="diet-dot" />
                {food.isVeg ? 'Pure Veg' : 'Non-Veg'}
              </span>
            </div>

            <h2 style={{ fontSize: '1.65rem' }}>{food.name}</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontWeight: 600,
                }}
              >
                <Star size={17} fill="#F59E0B" color="#F59E0B" />
                {food.rating} Rating
              </span>
              <span style={{ color: 'var(--text-muted)' }}>&bull;</span>
              <span
                style={{
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                ₹{food.price}
              </span>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              {food.description}
            </p>

            <div>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
                Key Ingredients
              </h4>
              <div className="ingredients-list">
                {food.ingredients.map((ing) => (
                  <span key={ing} className="ingredient-chip">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
                marginTop: 'auto',
                paddingTop: '14px',
                borderTop: '1px solid var(--border)',
              }}
            >
              <div className="qty-control">
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={15} />
                </button>
                <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={handleAdd}
              >
                <ShoppingBag size={18} />
                Add to Cart &bull; ₹{food.price * quantity}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
