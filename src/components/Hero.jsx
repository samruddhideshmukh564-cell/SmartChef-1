import { Flame, ShieldCheck, Truck, ArrowRight, Sparkles } from 'lucide-react';

export default function Hero({ onExploreMenu, onOrderNow }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Fresh &bull; Delicious &bull; Made With Love</span>
          </div>

          <h1 className="hero-title">
            Good Food, Great Taste, <span>Delivered to You!</span>
          </h1>

          <p className="hero-desc">
            Explore delicious meals, discover your favourite flavours and order
            fresh food from our exclusive collection.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onExploreMenu}
            >
              Explore Menu <ArrowRight size={18} />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onOrderNow}
            >
              Order Now
            </button>
          </div>

          <div className="hero-features">
            <div className="hero-feature-item">
              <div className="hero-feature-icon">
                <Flame size={18} />
              </div>
              <span>Freshly Prepared</span>
            </div>
            <div className="hero-feature-item">
              <div className="hero-feature-icon">
                <ShieldCheck size={18} />
              </div>
              <span>Quality Ingredients</span>
            </div>
            <div className="hero-feature-item">
              <div className="hero-feature-icon">
                <Truck size={18} />
              </div>
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-pill floating-pill-1">
            <span>🍕 Stone-Baked Pizzas</span>
          </div>

          <div className="hero-collage-main">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
              alt="Artisan Cheese Burst Pizza"
            />
            <span className="hero-img-tag">Wood-Fired Pizza</span>
          </div>

          <div className="hero-collage-sub">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
              alt="Gourmet Burger"
            />
            <span className="hero-img-tag">Juicy Burgers</span>
          </div>

          <div className="hero-collage-sub">
            <img
              src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
              alt="Chocolate Lava Cake"
            />
            <span className="hero-img-tag">Chocolate Cake</span>
          </div>

          <div className="hero-collage-sub" style={{ gridColumn: '1 / -1', height: '140px' }}>
            <img
              src="https://images.unsplash.com/photo-1621996346565-e3d3d4a7582a?auto=format&fit=crop&w=900&q=80"
              alt="Creamy Italian Pasta"
            />
            <span className="hero-img-tag">Fresh Herb Pasta</span>
          </div>

          <div className="floating-pill floating-pill-2">
            <span>⭐ 4.9 Rated Kitchen</span>
          </div>
        </div>
      </div>
    </section>
  );
}
