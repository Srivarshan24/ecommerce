import React from 'react';

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><rect width='80' height='80' fill='%231c1c1c'/><rect x='22' y='22' width='16' height='16' rx='3' fill='%23ffffff'/><rect x='42' y='22' width='16' height='16' rx='3' fill='%239ca3af'/><rect x='22' y='42' width='16' height='16' rx='3' fill='%239ca3af'/><rect x='42' y='42' width='16' height='16' rx='3' fill='%23ffffff'/></svg>";

function OrderTrackingPage({ order, onContinueShopping }) {
  if (!order) {
    return (
      <section className="order-page-wrapper">
        <div className="empty-state-box">
          <p>No recent order found.</p>
          <button className="primary-btn" onClick={onContinueShopping}>
            Explore Shop
          </button>
        </div>
      </section>
    );
  }

  const deliveryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(
    'en-IN',
    { weekday: 'short', day: 'numeric', month: 'short' }
  );

  const totalQty = order.items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <section className="order-page-wrapper">
      <div className="order-page-hero">
        <div className="success-check-circle">✓</div>
        <h2>Order Placed Successfully</h2>
        <p>
          Thank you, <strong>{order.customerName || 'Valued Customer'}</strong>! Your order has been confirmed and is being prepared.
        </p>
        <span className="order-id-pill">Order ID: {order.orderId}</span>
      </div>

      <div className="order-page-grid">
        {/* Left Column: Order Summary & Ordered Items with Images */}
        <div className="order-page-left">
          <div className="order-page-card">
            <h3>ORDER DETAILS</h3>
            <div className="order-meta-grid">
              <div className="order-meta-item">
                <span>DATE & TIME</span>
                <strong>{order.placedAt || 'Just now'}</strong>
              </div>
              <div className="order-meta-item">
                <span>PAYMENT STATUS</span>
                <strong className="status-paid-text">● Verified</strong>
              </div>
              <div className="order-meta-item">
                <span>CUSTOMER EMAIL</span>
                <strong className="order-meta-email" title={order.email}>
                  {order.email || 'guest@shopkart.in'}
                </strong>
              </div>
              <div className="order-meta-item">
                <span>EST. DELIVERY</span>
                <strong>{deliveryDate}</strong>
              </div>
            </div>
          </div>

          <div className="order-page-card">
            <div className="receipt-section-head">
              <h3>ITEMS ORDERED ({totalQty})</h3>
              <span className="receipt-count-badge">
                {order.items.length} {order.items.length === 1 ? 'product' : 'products'}
              </span>
            </div>

            <div className="receipt-products-list">
              {order.items.map((item) => (
                <div key={item._id} className="receipt-product-row order-page-item-row">
                  <img
                    src={item.image || FALLBACK_IMG}
                    alt={item.name}
                    className="receipt-product-img order-page-item-img"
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
                <span>₹{order.totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="receipt-item-line">
                <span>Express Shipping</span>
                <span className="free-shipping-tag">FREE</span>
              </div>
              <div className="receipt-total-line">
                <span>Total Paid</span>
                <strong>₹{order.totalAmount.toLocaleString('en-IN')}.00</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Order Tracking Timeline */}
        <div className="order-page-right">
          <div className="order-page-card tracking-card">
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

            <button className="checkout-btn order-page-continue-btn" onClick={onContinueShopping}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderTrackingPage;
