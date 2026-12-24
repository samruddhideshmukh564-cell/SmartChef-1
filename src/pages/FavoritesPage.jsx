import { Heart, ArrowLeft } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import FoodCard from '../components/FoodCard';

export default function FavoritesPage({ onBackToMenu, onViewDetails }) {
  const { favorites } = useFavorites();

  return (
    <section className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '28px',
          }}
        >
          <div>
            <h1 style={{ fontSize: '2rem' }}>Your Saved Favourites</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Dishes you've hearted for quick ordering.
            </p>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={onBackToMenu}>
            <ArrowLeft size={16} /> Back to Menu
          </button>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-state">
            <div className="empty-illustration">
              <Heart size={42} />
            </div>
            <h3 style={{ marginBottom: '8px' }}>No saved favourites yet</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              Tap the heart icon on any dish to save it to your personal collection.
            </p>
            <button type="button" className="btn btn-primary" onClick={onBackToMenu}>
              Discover Dishes
            </button>
          </div>
        ) : (
          <div className="food-grid">
            {favorites.map((food) => (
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
