import React, { useState } from 'react';

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><rect width='80' height='80' fill='%231c1c1c'/><rect x='22' y='22' width='16' height='16' rx='3' fill='%23ffffff'/><rect x='42' y='22' width='16' height='16' rx='3' fill='%239ca3af'/><rect x='22' y='42' width='16' height='16' rx='3' fill='%239ca3af'/><rect x='42' y='42' width='16' height='16' rx='3' fill='%23ffffff'/></svg>";

function CartDrawer({ cart, removeFromCart, handleCheckout, setIsCartOpen }) {
  const [orderReceipt, setOrderReceipt] = useState(null);
  const [placing, setPlacing] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const onBuyClick = async () => {
    setPlacing(true);
    const createdOrder = await handleCheckout(totalAmount);
    setPlacing(false);

    if (createdOrder) {
      setOrderReceipt(createdOrder);
    }
  };

  // Estimated delivery date (3 days from today)
  const deliveryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(
    'en-IN',
    { weekday: 'short', day: 'numeric', month: 'short' }
  );

  const totalQty = orderReceipt
    ? orderReceipt.items.reduce((sum, item) => sum + item.qty, 0)
    : 0;

  return (
    <div className="cart-overlay">
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>{orderReceipt ? 'Order Confirmation' : 'Shopping Bag'}</h2>
          <button
            className="close-btn"
            onClick={() => {
              setOrderReceipt(null);
              setIsCartOpen(false);
            }}
          >
            ✕
          </button>
        </div>

        {orderReceipt ? (
          /* Enhanced Order Confirmation & Live Tracking View */
          <div className="order-success-panel">
            <div className="success-banner-card">
              <div className="success-check-circle">✓</div>
              <h3>Order Placed Successfully</h3>
              <p>
                Thank you, <strong>{orderReceipt.customerName || 'Valued Customer'}</strong>! Your order is confirmed.
              </p>
              <span className="order-id-pill">Order ID: {orderReceipt.orderId}</span>

              <div className="order-meta-grid">
                <div className="order-meta-item">
                  <span>DATE & TIME</span>
                  <strong>{orderReceipt.placedAt || 'Just now'}</strong>
                </div>
                <div className="order-meta-item">
                  <span>PAYMENT</span>
                  <strong className="status-paid-text">● Verified</strong>
                </div>
                <div className="order-meta-item">
                  <span>EMAIL</span>
                  <strong className="order-meta-email" title={orderReceipt.email}>
                    {orderReceipt.email || 'guest@shopkart.in'}
                  </strong>
                </div>
                <div className="order-meta-item">
                  <span>EST. DELIVERY</span>
                  <strong>{deliveryDate}</strong>
                </div>
              </div>
            </div>

            {/* Ordered Products with Images */}
            <div className="receipt-items-summary">
              <div className="receipt-section-head">
                <h4>ITEMS ORDERED ({totalQty})</h4>
                <span className="receipt-count-badge">
                  {orderReceipt.items.length}{' '}
                  {orderReceipt.items.length === 1 ? 'product' : 'products'}
                </span>
              </div>

              <div className="receipt-products-list">
                {orderReceipt.items.map((item) => (
                  <div key={item._id} className="receipt-product-row">
                    <img
                      src={item.image || FALLBACK_IMG}
                      alt={item.name}
                      className="receipt-product-img"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMG;
                      }}
                    />
                    <div className="receipt-product-meta">
                      <span className="receipt-product-cat">{item.category || 'Item'}</span>
                      <strong className="receipt-product-name">{item.name}</strong>
                      <span className="receipt-product-qty">
                        ₹{Number(item.price).toLocaleString('en-IN')} × {item.qty}
                      </span>
                    </div>
                    <strong className="receipt-product-price">
                      ₹{(item.price * item.qty).toLocaleString('en-IN')}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="receipt-breakdown">
                <div className="receipt-item-line">
                  <span>Subtotal</span>
                  <span>₹{orderReceipt.totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="receipt-item-line">
                  <span>Express Shipping</span>
                  <span className="free-shipping-tag">FREE</span>
                </div>
                <div className="receipt-total-line">
                  <span>Total Paid</span>
                  <strong>₹{orderReceipt.totalAmount.toLocaleString('en-IN')}.00</strong>
                </div>
              </div>
            </div>

            {/* Live Shipment Status Timeline */}
            <div className="tracking-card">
              <div className="tracking-header-row">
                <span>LIVE SHIPMENT STATUS</span>
                <strong>Est. {deliveryDate}</strong>
              </div>

              <div className="tracking-timeline">
                <div className="track-step completed">
                  <div className="track-dot" />
                  <div className="track-info">
                    <strong>Order Confirmed</strong>
                    <span>Payment verified • Just now</span>
                  </div>
                </div>

                <div className="track-step active">
                  <div className="track-dot" />
                  <div className="track-info">
                    <strong>Preparing at Studio Warehouse</strong>
                    <span>Quality check & packaging in progress</span>
                  </div>
                </div>

                <div className="track-step">
                  <div className="track-dot" />
                  <div className="track-info">
                    <strong>Out for Courier Dispatch</strong>
                    <span>Delhivery / BlueDart Express</span>
                  </div>
                </div>

                <div className="track-step">
                  <div className="track-dot" />
                  <div className="track-info">
                    <strong>Expected Delivery</strong>
                    <span>By {deliveryDate} • Doorstep delivery</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="checkout-btn"
              onClick={() => {
                setOrderReceipt(null);
                setIsCartOpen(false);
              }}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          /* Normal Shopping Bag View */
          <>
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
          </>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;
