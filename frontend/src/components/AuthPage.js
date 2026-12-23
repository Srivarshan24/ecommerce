import React, { useState } from 'react';
import API_BASE_URL from '../config';

function AuthPage({ user, onLoginSuccess, onLogout, onBack }) {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isSignup
      ? `${API_BASE_URL}/api/auth/signup`
      : `${API_BASE_URL}/api/auth/login`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        onLoginSuccess(data.user);
      } else {
        setError(data.error || 'Authentication failed.');
      }
    } catch (err) {
      setError('Cannot connect to server. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  // Signed-In Account View
  if (user) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <span className="auth-eyebrow">MEMBER ACCOUNT</span>
          <h2>Welcome, {user.name}</h2>
          <p className="auth-subtext">{user.email}</p>

          <div className="account-details-box">
            <div className="account-row">
              <span>Status</span>
              <strong>Active Member</strong>
            </div>
            <div className="account-row">
              <span>Shipping Perks</span>
              <strong>Free Express Delivery</strong>
            </div>
          </div>

          <div className="auth-btn-stack">
            <button className="primary-btn" onClick={onBack}>
              Continue Shopping
            </button>
            <button className="logout-outline-btn" onClick={onLogout}>
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Login / Sign Up Form View
  return (
    <div className="auth-container">
      <div className="auth-card">
        <span className="auth-eyebrow">SHOPKART STUDIO</span>
        <h2>{isSignup ? 'Create Account' : 'Sign In'}</h2>
        <p className="auth-subtext">
          {isSignup
            ? 'Join for faster checkout and saved wishlist items.'
            : 'Enter your credentials to access your account.'}
        </p>

        {error && <div className="auth-error-msg">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isSignup && (
            <div className="input-group">
              <label>FULL NAME</label>
              <input
                type="text"
                placeholder="e.g., Arjun Kumar"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          )}

          <div className="input-group">
            <label>EMAIL ADDRESS</label>
            <input
              type="email"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>PASSWORD</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              minLength="4"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Please wait...' : isSignup ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="auth-switch-row">
          <span>
            {isSignup ? 'Already have an account?' : 'New to ShopKart Studio?'}
          </span>
          <button
            type="button"
            className="auth-switch-link"
            onClick={() => {
              setIsSignup(!isSignup);
              setError('');
            }}
          >
            {isSignup ? 'Sign In' : 'Create Account'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
