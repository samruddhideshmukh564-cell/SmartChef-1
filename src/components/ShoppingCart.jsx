import { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ShoppingCart({ isOpen, onClose, onCheckout, onViewCartPage }) {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    discountAmount,
    finalTotal,
    appliedOffer,
    removeOffer,
  } = useCart();
  const { showToast } = useToast();
  const [confirmClear, setConfirmClear] = useState(false);

  if (!isOpen) return null;

  const handleRemove = (item) => {
    if (window.confirm(`Remove ${item.name} from your cart?`)) {
      removeFromCart(item.id);
      showToast(`Removed ${item.name} from cart`, 'info');
    }
  };

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearCart();
    setConfirmClear(false);
    showToast('Cart cleared', 'info');
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="drawer-panel"
        aria-label="Shopping Cart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={22} color="var(--primary)" />
            <h3 style={{ fontSize: '1.2rem' }}>Your Cart</h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close cart"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-illustration">
                <ShoppingBag size={42} />
              </div>
              <h3 style={{ marginBottom: '8px' }}>Your cart is empty</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                Add delicious pizzas, burgers, or chocolate desserts to get started!
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onClose}
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {cartItems.length} unique {cartItems.length === 1 ? 'item' : 'items'}
                </span>
                <button
                  type="button"
                  style={{ fontSize: '0.82rem', color: 'var(--danger)', fontWeight: 600 }}
                  onClick={handleClear}
                >
                  {confirmClear ? 'Click again to confirm clear' : 'Clear Cart'}
                </button>
              </div>

              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <div>
                        <h4 style={{ fontSize: '0.96rem' }}>{item.name}</h4>
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          ₹{item.price} each
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'var(--danger)' }}
                        onClick={() => handleRemove(item)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '8px',
                      }}
                    >
                      <div className="qty-control" style={{ padding: '2px 6px' }}>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span style={{ fontWeight: 700 }}>
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            {appliedOffer && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'var(--accent-light)',
                  color: 'var(--accent)',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  marginBottom: '12px',
                }}
              >
                <span>Offer Applied: {appliedOffer.code}</span>
                <button type="button" onClick={removeOffer}>
                  Remove
                </button>
              </div>
            )}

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

            <div style={{ display: 'grid', gap: '10px', marginTop: '14px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
              >
                Proceed to Checkout <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  onClose();
                  onViewCartPage();
                }}
              >
                View Full Cart Page
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
