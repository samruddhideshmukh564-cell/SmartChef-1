import { useState } from 'react';
import { X, User, LogOut } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function AuthModal({ isOpen, onClose, user, onLogin, onLogout }) {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showToast('Please enter a valid name and email.', 'error');
      return;
    }
    onLogin({ name: name.trim(), email: email.trim() });
    showToast(`Welcome, ${name.trim()}!`, 'success');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        style={{ maxWidth: '420px', padding: '28px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        {user ? (
          <div style={{ textAlign: 'center' }}>
            <div className="empty-illustration" style={{ width: '72px', height: '72px' }}>
              <User size={32} />
            </div>
            <h3 style={{ marginBottom: '4px' }}>{user.name}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
              {user.email} (Demo Profile)
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                onLogout();
                showToast('Signed out of demo profile', 'info');
                onClose();
              }}
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        ) : (
          <form className="form-grid" onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '1.35rem' }}>Demo Profile Sign In</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Sign in locally to pre-fill your name and email at checkout.
            </p>
            <div className="form-field">
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Continue as Guest / Demo User
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
