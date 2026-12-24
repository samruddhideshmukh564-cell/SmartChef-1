import { ShoppingBag, Plus, Minus, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function CartPage({ onBackToMenu, onProceedToCheckout }) {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    discountAmount,
    finalTotal,
    appliedOffer,
  } = useCart();
  const { showToast } = useToast();

  const handleRemove = (item) => {
    if (window.confirm(`Remove ${item.name} from your cart?`)) {
      removeFromCart(item.id);
      showToast(`Removed ${item.name}`, 'info');
    }
  };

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
            <h1 style={{ fontSize: '2rem' }}>Your Shopping Cart</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Review your items, adjust quantities, and proceed to demo checkout.
            </p>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={onBackToMenu}>
            <ArrowLeft size={16} /> Back to Menu
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-illustration">
              <ShoppingBag size={42} />
            </div>
            <h3 style={{ marginBottom: '8px' }}>Your cart is empty</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              Explore our menu and add your favourite dishes!
            </p>
            <button type="button" className="btn btn-primary" onClick={onBackToMenu}>
              Explore Foods
            </button>
          </div>
        ) : (
          <div className="checkout-grid">
            <div style={{ display: 'grid', gap: '16px' }}>
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item" style={{ padding: '16px' }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                    style={{ width: '92px', height: '92px' }}
                  />
                  <div className="cart-item-info">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                      <div>
                        <h3 style={{ fontSize: '1.1rem' }}>{item.name}</h3>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                          {item.category} &bull; ₹{item.price} each
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'var(--danger)' }}
                        onClick={() => handleRemove(item)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '12px',
                      }}
                    >
                      <div className="qty-control">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontWeight: 700 }}>{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <strong style={{ fontSize: '1.1rem' }}>
                        ₹{item.price * item.quantity}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="checkout-card">
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>
                Price Summary
              </h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="summary-row" style={{ color: 'var(--accent)' }}>
                  <span>Discount ({appliedOffer?.code})</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Final Total</span>
                <span>₹{finalTotal}</span>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '18px' }}
                onClick={onProceedToCheckout}
              >
                Proceed to Checkout <ArrowRight size={17} />
              </button>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
