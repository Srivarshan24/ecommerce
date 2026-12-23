import React, { useState } from 'react';

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><rect width='80' height='80' fill='%231c1c1c'/><rect x='22' y='22' width='16' height='16' rx='3' fill='%23ffffff'/><rect x='42' y='22' width='16' height='16' rx='3' fill='%239ca3af'/><rect x='22' y='42' width='16' height='16' rx='3' fill='%239ca3af'/><rect x='42' y='42' width='16' height='16' rx='3' fill='%23ffffff'/></svg>";

function CartDrawer({ cart, removeFromCart, handleCheckout, setIsCartOpen }) {
  const [placing, setPlacing] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const onBuyClick = async () => {
    setPlacing(true);
    await handleCheckout(totalAmount);
    setPlacing(false);
  };

  return (
    <div className="cart-overlay">
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>Shopping Bag</h2>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="empty-cart">Your bag is empty.</p>
          ) : (
            cart.map((item) => (
              <div key={item._id} className="cart-item">
                <img
                  src={item.image || FALLBACK_IMG}
                  alt={item.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = FALLBACK_IMG;
                  }}
                />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>
                    ₹{Number(item.price).toLocaleString('en-IN')} × {item.qty}
                  </p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total Amount:</span>
              <strong>₹{totalAmount.toLocaleString('en-IN')}</strong>
            </div>
            <button
              className="checkout-btn"
              onClick={onBuyClick}
              disabled={placing}
            >
              {placing ? 'Confirming Order...' : 'Proceed to Buy'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;
