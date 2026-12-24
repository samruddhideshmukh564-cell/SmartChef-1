import {
  UtensilsCrossed,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigateSection, onSelectCategory }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ color: '#FFFFFF', marginBottom: '14px' }}>
              <div className="logo-icon">
                <UtensilsCrossed size={22} />
              </div>
              <div>
                Food <span>Explorer</span>
              </div>
            </div>
            <p style={{ color: '#C9B5AA', fontSize: '0.9rem', maxWidth: '300px' }}>
              A premium online food discovery and ordering showcase crafted with
              rich flavours, artisan desserts, and warm hospitality.
            </p>
            <div className="social-links">
              <a
                href="#home"
                aria-label="Instagram"
                className="social-btn"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="#home"
                aria-label="Twitter"
                className="social-btn"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a
                href="#home"
                aria-label="Facebook"
                className="social-btn"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onNavigateSection('home')}>
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('explore')}>
                  Explore Foods
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('offers')}>
                  Special Offers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('about')}>
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('contact')}>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4>Popular Categories</h4>
            <ul className="footer-links">
              {['Pizza', 'Burgers', 'Chocolate Desserts', 'Pasta', 'Indian Food', 'Beverages'].map(
                (cat) => (
                  <li key={cat}>
                    <button type="button" onClick={() => onSelectCategory(cat)}>
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4>Contact Us</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C9B5AA', fontSize: '0.9rem' }}>
                <MapPin size={16} color="#F26A38" />
                Bengaluru, India
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C9B5AA', fontSize: '0.9rem' }}>
                <Phone size={16} color="#F26A38" />
                +91 98765 43210
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C9B5AA', fontSize: '0.9rem' }}>
                <Mail size={16} color="#F26A38" />
                hello@foodexplorer.demo
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {CURRENT_YEAR} Food Explorer. Frontend Demo Project.
          </p>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ borderColor: 'rgba(255,255,255,0.25)', color: '#FFFFFF' }}
            onClick={scrollToTop}
          >
            <ArrowUp size={15} /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
