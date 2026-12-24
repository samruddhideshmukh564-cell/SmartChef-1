import { useState, useMemo, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { FOODS } from './data/foods';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ShoppingCart from './components/ShoppingCart';
import FoodDetails from './components/FoodDetails';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import FavoritesPage from './pages/FavoritesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [selectedFood, setSelectedFood] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('food_explorer_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCategoryChange = (cat) => {
    setIsLoading(true);
    setSelectedCategory(cat);
    setTimeout(() => setIsLoading(false), 180);
  };

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setDietFilter('all');
    setSortBy('featured');
    setSearchQuery('');
  };

  const filteredFoods = useMemo(() => {
    let list = [...FOODS];

    if (selectedCategory !== 'All') {
      list = list.filter((item) => item.category === selectedCategory);
    }

    if (dietFilter === 'veg') {
      list = list.filter((item) => item.isVeg);
    } else if (dietFilter === 'nonveg') {
      list = list.filter((item) => !item.isVeg);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [selectedCategory, dietFilter, sortBy, searchQuery]);

  const handleNavigatePage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFooterSection = (sectionId) => {
    setCurrentPage('home');
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleFooterCategory = (cat) => {
    setCurrentPage('home');
    handleCategoryChange(cat);
    setTimeout(() => {
      document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('food_explorer_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('food_explorer_user');
  };

  return (
    <div>
      <Navbar
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        user={user}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main>
        {currentPage === 'home' && (
          <Home
            filteredFoods={filteredFoods}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
            dietFilter={dietFilter}
            onDietFilterChange={setDietFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearFilters={handleClearFilters}
            onViewDetails={setSelectedFood}
            isLoading={isLoading}
          />
        )}

        {currentPage === 'cart' && (
          <CartPage
            onBackToMenu={() => handleNavigatePage('home')}
            onProceedToCheckout={() => handleNavigatePage('checkout')}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            onBackToMenu={() => handleNavigatePage('home')}
            user={user}
          />
        )}

        {currentPage === 'favorites' && (
          <FavoritesPage
            onBackToMenu={() => handleNavigatePage('home')}
            onViewDetails={setSelectedFood}
          />
        )}
      </main>

      <Footer
        onNavigateSection={handleFooterSection}
        onSelectCategory={handleFooterCategory}
      />

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => handleNavigatePage('checkout')}
        onViewCartPage={() => handleNavigatePage('cart')}
      />

      <FoodDetails
        key={selectedFood?.id || 'none'}
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
