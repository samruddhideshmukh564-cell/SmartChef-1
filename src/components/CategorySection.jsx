import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/foods';

export default function CategorySection({ selectedCategory, onSelectCategory }) {
  const handleSelect = (categoryId) => {
    onSelectCategory(categoryId);
    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="categories" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Curated Cravings</span>
          <h2 className="section-title">Explore Our Delicious Categories</h2>
          <p className="section-subtitle">
            Find something delicious for every craving.
          </p>
          <div style={{ marginTop: '20px' }}>
            <button
              type="button"
              className={`filter-pill ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => handleSelect('All')}
            >
              All Foods
            </button>
          </div>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-card ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => handleSelect(cat.id)}
            >
              <div className="category-img-wrap">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <div className="category-body">
                <div>
                  <h3 className="category-name">{cat.name}</h3>
                  <p className="category-desc">{cat.description}</p>
                </div>
                <span className="category-cta">
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
