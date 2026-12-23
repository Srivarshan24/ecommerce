import React, { useState } from 'react';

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

  return (
    <div className="cart-overlay">
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>{orderReceipt ? 'Order Tracking' : 'Shopping Bag'}</h2>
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
          /* Success Message & Live Order Tracking View */
          <div className="order-success-panel">
            <div className="success-banner-card">
              <div className="success-check-circle">✓</div>
              <h3>Order Placed Successfully</h3>
              <p>Thank you for shopping with ShopKart Studio.</p>
              <span className="order-id-pill">Order ID: {orderReceipt.orderId}</span>
            </div>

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

            <div className="receipt-items-summary">
              <h4>ITEMS ORDERED ({orderReceipt.items.length})</h4>
              {orderReceipt.items.map((item) => (
                <div key={item._id} className="receipt-item-line">
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <strong>₹{(item.price * item.qty).toLocaleString('en-IN')}</strong>
                </div>
              ))}
              <div className="receipt-total-line">
                <span>Total Paid</span>
                <strong>₹{orderReceipt.totalAmount.toLocaleString('en-IN')}</strong>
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
                    <img src={item.image} alt={item.name} />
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
