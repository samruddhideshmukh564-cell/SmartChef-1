import { ArrowLeft } from 'lucide-react';
import Checkout from '../components/Checkout';

export default function CheckoutPage({ onBackToMenu, user }) {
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
            <h1 style={{ fontSize: '2rem' }}>Demo Checkout</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Complete your delivery information to place a demo order.
            </p>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={onBackToMenu}>
            <ArrowLeft size={16} /> Back to Menu
          </button>
        </div>

        <Checkout onBackToMenu={onBackToMenu} user={user} />
      </div>
    </section>
  );
}
