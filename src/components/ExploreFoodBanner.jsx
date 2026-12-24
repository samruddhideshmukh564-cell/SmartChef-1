import { ArrowRight, ShoppingBag } from 'lucide-react';
import { FOODS } from '../data/foods';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const FEATURED_DISCOVER = [
  {
    foodId: 29,
    title: 'Mediterranean Quinoa Power Bowl',
    calories: 320,
    ingredientsCount: 11,
    source: 'Fresh Bowls',
  },
  {
    foodId: 4,
    title: 'Char-Grilled Paneer Tikka Pizza',
    calories: 540,
    ingredientsCount: 9,
    source: 'Stone Oven Kitchen',
  },
  {
    foodId: 22,
    title: 'Hyderabadi Saffron Veg Biryani',
    calories: 485,
    ingredientsCount: 14,
    source: 'Royal Indian',
  },
  {
    foodId: 9,
    title: 'Molten Belgian Chocolate Lava Cake',
    calories: 390,
    ingredientsCount: 7,
    source: 'Belgian Bakery',
  },
];

export default function ExploreFoodBanner({
  searchQuery,
  onSearchChange,
  onViewDetails,
}) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section explore-banner-section">
      <div className="container">
        <div className="explore-hero-banner">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80"
            alt="Explore the world with food"
            className="explore-hero-bg"
          />
          <div className="explore-hero-overlay" />
          <div className="explore-hero-content">
            <h2>Explore the world with food</h2>
            <p>Curated dishes &amp; chef-crafted flavours at your fingertips</p>

            <form className="explore-pill-search" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Find your dish or craving..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              <button
                type="submit"
                className="explore-pill-btn"
                aria-label="Search food"
              >
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="discover-subhead">
          <h3>Popular Picks &amp; Recipes</h3>
          <button
            type="button"
            className="category-cta"
            onClick={() =>
              document
                .getElementById('explore')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            View Full Menu <ArrowRight size={15} />
          </button>
        </div>

        <div className="discover-grid">
          {FEATURED_DISCOVER.map((item) => {
            const food = FOODS.find((f) => f.id === item.foodId);
            if (!food) return null;

            return (
              <article
                key={item.foodId}
                className="discover-card"
                onClick={() => onViewDetails(food)}
              >
                <div className="discover-img-wrap">
                  <img src={food.image} alt={item.title} loading="lazy" />
                </div>
                <div className="discover-body">
                  <h4 className="discover-title">{item.title}</h4>
                  <div className="discover-meta">
                    <span>
                      <strong>{item.calories}</strong> Calories
                    </span>
                    <span className="discover-divider" />
                    <span>
                      <strong>{item.ingredientsCount}</strong> Ingredients
                    </span>
                  </div>
                  <div className="discover-footer">
                    <span className="discover-source">{item.source}</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(food, 1);
                        showToast(`${food.name} added to cart!`, 'success');
                      }}
                    >
                      <ShoppingBag size={14} /> ₹{food.price}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
