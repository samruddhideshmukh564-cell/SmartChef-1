import { useState } from 'react';
import { CheckCircle2, Truck, Zap, CreditCard, Smartphone, Banknote, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function Checkout({ onBackToMenu, user }) {
  const {
    cartItems,
    subtotal,
    deliveryFee,
    discountAmount,
    finalTotal,
    appliedOffer,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    mobile: '',
    email: user?.email || '',
    address: '',
    city: '',
    pinCode: '',
    deliveryOption: 'standard',
    paymentMethod: 'cod',
  });

  const [errors, setErrors] = useState({});
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const expressCharge = form.deliveryOption === 'express' ? 50 : 0;
  const computedTotal = finalTotal + (cartItems.length > 0 ? expressCharge : 0);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      next.address = 'Please enter your complete delivery address.';
    }
    if (!form.city.trim()) next.city = 'City is required.';
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    return next;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showToast('Please complete all required checkout fields.', 'error');
      return;
    }

    const demoOrderId = `FE-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmation({
      orderId: demoOrderId,
      customerName: form.fullName,
      total: computedTotal,
      deliveryOption: form.deliveryOption,
      paymentMethod: form.paymentMethod,
      itemCount: cartItems.reduce((sum, i) => sum + i.quantity, 0),
    });

    clearCart();
    showToast(`Demo Order ${demoOrderId} placed!`, 'success');
  };

  if (orderConfirmation) {
    return (
      <div className="checkout-card" style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
        <div
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '50%',
            background: 'var(--accent-light)',
            color: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 18px',
          }}
        >
          <CheckCircle2 size={42} />
        </div>
        <h2 style={{ marginBottom: '10px' }}>Demo Order Confirmed!</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
          Thank you, <strong>{orderConfirmation.customerName}</strong>! Your demo
          order has been recorded locally.
        </p>

        <div
          style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '18px',
            textAlign: 'left',
            marginBottom: '20px',
            display: 'grid',
            gap: '8px',
          }}
        >
          <div className="summary-row">
            <span>Demo Order ID</span>
            <strong>{orderConfirmation.orderId}</strong>
          </div>
          <div className="summary-row">
            <span>Items Ordered</span>
            <strong>{orderConfirmation.itemCount}</strong>
          </div>
          <div className="summary-row">
            <span>Delivery Mode</span>
            <strong style={{ textTransform: 'capitalize' }}>
              {orderConfirmation.deliveryOption} Delivery
            </strong>
          </div>
          <div className="summary-row">
            <span>Payment Option</span>
            <strong style={{ textTransform: 'uppercase' }}>
              {orderConfirmation.paymentMethod}
            </strong>
          </div>
          <div className="summary-row summary-total">
            <span>Demo Total</span>
            <span>₹{orderConfirmation.total}</span>
          </div>
        </div>

        <p
          style={{
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
            marginBottom: '22px',
          }}
        >
          Note: This is a frontend demonstration. No real payment was processed
          and no physical food delivery will occur.
        </p>

        <button type="button" className="btn btn-primary" onClick={onBackToMenu}>
          Continue Exploring Menu
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="empty-state">
        <h2 style={{ marginBottom: '10px' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
          Add some dishes before proceeding to checkout.
        </p>
        <button type="button" className="btn btn-primary" onClick={onBackToMenu}>
          <ArrowLeft size={16} /> Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-grid">
      <form className="checkout-card form-grid" onSubmit={handlePlaceOrder} noValidate>
        <h2 style={{ fontSize: '1.45rem', marginBottom: '4px' }}>
          Customer &amp; Delivery Details
        </h2>
        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Frontend Demo Checkout &mdash; no real payment or delivery is processed.
        </p>

        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="co-name">Full Name</label>
            <input
              id="co-name"
              type="text"
              placeholder="e.g. Aarav Sharma"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
            {errors.fullName && <span className="field-error">{errors.fullName}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="co-mobile">Mobile Number</label>
            <input
              id="co-mobile"
              type="tel"
              placeholder="10-digit mobile number"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            />
            {errors.mobile && <span className="field-error">{errors.mobile}</span>}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="co-email">Email Address</label>
          <input
            id="co-email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="co-address">Delivery Address</label>
          <textarea
            id="co-address"
            rows="2"
            placeholder="House/Flat No., Street, Landmark"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
          {errors.address && <span className="field-error">{errors.address}</span>}
        </div>

        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="co-city">City</label>
            <input
              id="co-city"
              type="text"
              placeholder="e.g. Bengaluru"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
            {errors.city && <span className="field-error">{errors.city}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="co-pin">PIN Code</label>
            <input
              id="co-pin"
              type="text"
              placeholder="6-digit PIN"
              value={form.pinCode}
              onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
            />
            {errors.pinCode && <span className="field-error">{errors.pinCode}</span>}
          </div>
        </div>

        <div>
          <label style={{ fontSize: '0.88rem', fontWeight: 600 }}>Delivery Options</label>
          <div className="option-cards">
            <button
              type="button"
              className={`option-card ${form.deliveryOption === 'standard' ? 'active' : ''}`}
              onClick={() => setForm({ ...form, deliveryOption: 'standard' })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <Truck size={17} color="var(--primary)" /> Standard Delivery
              </div>
              <small style={{ color: 'var(--text-muted)' }}>35&ndash;45 mins &bull; Regular</small>
            </button>

            <button
              type="button"
              className={`option-card ${form.deliveryOption === 'express' ? 'active' : ''}`}
              onClick={() => setForm({ ...form, deliveryOption: 'express' })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <Zap size={17} color="var(--primary)" /> Express Delivery
              </div>
              <small style={{ color: 'var(--text-muted)' }}>20 mins &bull; +₹50</small>
            </button>
          </div>
        </div>

        <div>
          <label style={{ fontSize: '0.88rem', fontWeight: 600 }}>
            Payment Options (Demo Only)
          </label>
          <div className="option-cards">
            <button
              type="button"
              className={`option-card ${form.paymentMethod === 'cod' ? 'active' : ''}`}
              onClick={() => setForm({ ...form, paymentMethod: 'cod' })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <Banknote size={17} color="var(--primary)" /> Cash on Delivery
              </div>
            </button>

            <button
              type="button"
              className={`option-card ${form.paymentMethod === 'upi' ? 'active' : ''}`}
              onClick={() => setForm({ ...form, paymentMethod: 'upi' })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <Smartphone size={17} color="var(--primary)" /> UPI Demo
              </div>
            </button>

            <button
              type="button"
              className={`option-card ${form.paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setForm({ ...form, paymentMethod: 'card' })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <CreditCard size={17} color="var(--primary)" /> Card Payment Demo
              </div>
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>
          Place Demo Order &bull; ₹{computedTotal}
        </button>
      </form>

      <aside className="checkout-card">
        <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Order Summary</h3>
        <div style={{ display: 'grid', gap: '12px', marginBottom: '18px' }}>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.92rem',
              }}
            >
              <span>
                {item.name} <strong>&times; {item.quantity}</strong>
              </span>
              <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          {discountAmount > 0 && (
            <div className="summary-row" style={{ color: 'var(--accent)' }}>
              <span>Offer ({appliedOffer?.code})</span>
              <span>-₹{discountAmount}</span>
            </div>
          )}
          <div className="summary-row">
            <span>Delivery Charges</span>
            <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
          </div>
          {expressCharge > 0 && (
            <div className="summary-row">
              <span>Express Upgrade</span>
              <span>₹{expressCharge}</span>
            </div>
          )}
          <div className="summary-row summary-total">
            <span>Final Total</span>
            <span>₹{computedTotal}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
