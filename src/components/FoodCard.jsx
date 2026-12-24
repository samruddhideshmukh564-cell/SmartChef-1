import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

export default function FoodCard({ food, onViewDetails }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const favorited = isFavorite(food.id);

  const handleAdd = () => {
    addToCart(food, 1);
    showToast(`${food.name} added to cart!`, 'success');
  };

  const handleFav = (e) => {
    e.stopPropagation();
    toggleFavorite(food);
    showToast(
      favorited
        ? `Removed ${food.name} from favourites`
        : `Saved ${food.name} to favourites`,
      'info'
    );
  };

  return (
    <article className="food-card">
      <div className="food-img-wrap">
        <img src={food.image} alt={food.name} loading="lazy" />

        <div className="food-top-badges">
          <span
            className={`diet-badge ${food.isVeg ? 'diet-veg' : 'diet-nonveg'}`}
          >
            <span className="diet-dot" />
            {food.isVeg ? 'Veg' : 'Non-Veg'}
          </span>

          <button
            type="button"
            className={`fav-btn ${favorited ? 'active' : ''}`}
            aria-label={favorited ? 'Remove from favourites' : 'Add to favourites'}
            onClick={handleFav}
          >
            <Heart size={18} fill={favorited ? 'currentColor' : 'none'} />
          </button>
        </div>

        <span className="food-rating-pill">
          <Star size={13} fill="#F59E0B" color="#F59E0B" />
          {food.rating}
        </span>
      </div>

      <div className="food-body">
        <span className="food-category-label">{food.category}</span>
        <h3 className="food-title">{food.name}</h3>
        <p className="food-desc">{food.description}</p>

        <div className="food-footer">
          <span className="food-price">₹{food.price}</span>
          <div className="food-card-actions">
            <button
              type="button"
              className="details-btn"
              onClick={() => onViewDetails(food)}
            >
              View Details
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleAdd}
            >
              <ShoppingBag size={15} />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
