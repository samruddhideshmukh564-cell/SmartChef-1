import { Search, RotateCcw, Utensils } from 'lucide-react';
import FoodCard from './FoodCard';

export default function ProductGrid({
  foods,
  selectedCategory,
  onSelectCategory,
  dietFilter,
  onDietFilterChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onClearFilters,
  onViewDetails,
  isLoading,
}) {
  return (
    <section id="explore" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Chef's Selection</span>
          <h2 className="section-title">Our Most Loved Dishes</h2>
          <p className="section-subtitle">
            Delicious food selected just for you.
          </p>
        </div>

        <div className="menu-controls">
          <div className="search-box">
            <Search size={18} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search dishes by name..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div className="filter-group">
            {selectedCategory !== 'All' && (
              <button
                type="button"
                className="filter-pill active"
                onClick={() => onSelectCategory('All')}
              >
                {selectedCategory} &times;
              </button>
            )}

            <button
              type="button"
              className={`filter-pill ${dietFilter === 'all' ? 'active' : ''}`}
              onClick={() => onDietFilterChange('all')}
            >
              All
            </button>
            <button
              type="button"
              className={`filter-pill ${dietFilter === 'veg' ? 'active' : ''}`}
              onClick={() => onDietFilterChange('veg')}
            >
              Veg Only
            </button>
            <button
              type="button"
              className={`filter-pill ${dietFilter === 'nonveg' ? 'active' : ''}`}
              onClick={() => onDietFilterChange('nonveg')}
            >
              Non-Veg
            </button>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort dishes"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>

            {(selectedCategory !== 'All' ||
              dietFilter !== 'all' ||
              sortBy !== 'featured' ||
              searchQuery.trim() !== '') && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onClearFilters}
              >
                <RotateCcw size={14} /> Clear Filters
              </button>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="food-grid">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton-card">
                <div className="skeleton-shimmer" />
              </div>
            ))}
          </div>
        ) : foods.length === 0 ? (
          <div className="empty-state">
            <div className="empty-illustration">
              <Utensils size={40} />
            </div>
            <h3 style={{ marginBottom: '8px' }}>No matching dishes found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              Try adjusting your search or clearing your active category and dietary filters.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onClearFilters}
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="food-grid">
            {foods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
