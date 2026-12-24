import { useState, useEffect } from 'react';
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  Sun,
  Moon,
  UtensilsCrossed,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore Foods' },
  { id: 'offers', label: 'Offers' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  currentPage,
  onNavigatePage,
  onOpenCart,
  onOpenAuth,
  user,
  searchQuery,
  onSearchChange,
}) {
  const { totalItems } = useCart();
  const { favoritesCount } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (currentPage !== 'home') return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let currentId = NAV_LINKS[0].id;
      let bestTop = -Infinity;

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos && el.offsetTop > bestTop) {
          bestTop = el.offsetTop;
          currentId = link.id;
        }
      }
      setActiveSection(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleSectionClick = (sectionId) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    if (currentPage !== 'home') {
      onNavigatePage('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchInput = (e) => {
    onSearchChange(e.target.value);
    if (currentPage !== 'home') {
      onNavigatePage('home');
    }
    setTimeout(() => {
      document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            handleSectionClick('home');
          }}
        >
          <div className="logo-icon">
            <UtensilsCrossed size={22} />
          </div>
          <div>
            Food <span>Explorer</span>
          </div>
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`nav-link ${
                  currentPage === 'home' && activeSection === link.id ? 'active' : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick(link.id);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Toggle search"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <Search size={19} />
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="View favorites"
            onClick={() => {
              setMobileOpen(false);
              onNavigatePage('favorites');
            }}
          >
            <Heart size={19} />
            {favoritesCount > 0 && (
              <span className="badge-count">{favoritesCount}</span>
            )}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Open shopping cart"
            onClick={onOpenCart}
          >
            <ShoppingCart size={19} />
            {totalItems > 0 && <span className="badge-count">{totalItems}</span>}
          </button>

          <button
            type="button"
            className="login-btn"
            onClick={onOpenAuth}
          >
            <User size={18} />
            <span>{user ? user.name.split(' ')[0] : 'Login'}</span>
          </button>

          <button
            type="button"
            className="icon-btn hamburger-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="nav-search-bar">
          <div className="container">
            <div className="nav-search-inner">
              <Search size={18} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Search pizzas, burgers, chocolate desserts, biryani..."
                value={searchQuery}
                onChange={handleSearchInput}
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange('')}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-menu">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={
                currentPage === 'home' && activeSection === link.id ? 'active' : ''
              }
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigatePage('cart');
            }}
          >
            View Cart Page ({totalItems})
          </button>
        </div>
      )}
    </header>
  );
}
