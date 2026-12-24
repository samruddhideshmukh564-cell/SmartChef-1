import { ShoppingBag, Sparkles } from 'lucide-react';
import { FOODS } from '../data/foods';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ChocolateHeaven({ onViewDetails }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const chocolateItems = FOODS.filter((item) => item.isChocolateSpecial);

  const handleAdd = (food) => {
    addToCart(food, 1);
    showToast(`${food.name} added to cart!`, 'success');
  };

  return (
    <section className="section chocolate-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">
            <Sparkles size={14} /> Indulgent Collection
          </span>
          <h2 className="section-title">
            Chocolate Heaven &ndash; A Little Happiness in Every Bite!
          </h2>
          <p className="section-subtitle">
            Crafted with rich Belgian cocoa, molten ganache, and velvety chocolate.
          </p>
        </div>

        <div className="choco-grid">
          {chocolateItems.map((item) => (
            <article key={item.id} className="choco-card">
              <div
                className="choco-img-wrap"
                style={{ cursor: 'pointer' }}
                onClick={() => onViewDetails(item)}
              >
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="choco-price-tag">₹{item.price}</span>
              </div>

              <div className="choco-body">
                <div>
                  <h3 className="food-title" style={{ marginBottom: '6px' }}>
                    {item.name}
                  </h3>
                  <p className="choco-desc">{item.description}</p>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => handleAdd(item)}
                >
                  <ShoppingBag size={15} />
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
