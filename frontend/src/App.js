import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import CartDrawer from './components/CartDrawer';
import AdminForm from './components/AdminForm';
import AuthPage from './components/AuthPage';
import OrderTrackingPage from './components/OrderTrackingPage';
import API_BASE_URL from './config';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [activePage, setActivePage] = useState('home');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopkart_wishlist')) || [];
    } catch {
      return [];
    }
  });
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopkart_user')) || null;
    } catch {
      return null;
    }
  });
  const [showAuth, setShowAuth] = useState(false);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/products`);
      const data = await response.json();
      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setProducts([]);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem('shopkart_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    localStorage.setItem('shopkart_user', JSON.stringify(loggedInUser));
    setShowAuth(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('shopkart_user');
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item._id === product._id);
    if (exists) {
      setWishlist(wishlist.filter((item) => item._id !== product._id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  const handleCheckout = async (totalAmount) => {
    const orderId = 'SK-' + Math.floor(100000 + Math.random() * 900000);
    const orderedItems = [...cart];

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: orderId,
          items: orderedItems,
          totalAmount,
          email: user ? user.email : 'guest@shopkart.in'
        })
      });

      if (response.ok) {
        const createdOrder = {
          orderId,
          items: orderedItems,
          totalAmount,
          email: user ? user.email : 'guest@shopkart.in',
          customerName: user ? user.name : 'Valued Customer',
          placedAt: new Date().toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })
        };
        setCart([]);
        setLastOrder(createdOrder);
        setIsCartOpen(false);
        setShowAdmin(false);
        setShowWishlistOnly(false);
        setShowAuth(false);
        setActivePage('order-success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return createdOrder;
      } else {
        alert('Could not place order. Check backend connection.');
        return null;
      }
    } catch (err) {
      alert('Failed to place order.');
      return null;
    }
  };

  const navigateTo = (page, selectedCat = 'All') => {
    setShowAdmin(false);
    setShowWishlistOnly(false);
    setShowAuth(false);
    setActivePage(page);
    setCategory(selectedCat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = Array.isArray(products)
    ? products.filter((item) => {
        const matchesSearch = item.name?.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === 'All' || item.category === category;
        const matchesWishlist =
          !showWishlistOnly || wishlist.some((w) => w._id === item._id);
        return matchesSearch && matchesCategory && matchesWishlist;
      })
    : [];

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app">
      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
        setIsCartOpen={setIsCartOpen}
        showAdmin={showAdmin}
        setShowAdmin={setShowAdmin}
        wishlistCount={wishlist.length}
        showWishlistOnly={showWishlistOnly}
        setShowWishlistOnly={setShowWishlistOnly}
        activePage={activePage}
        navigateTo={navigateTo}
        user={user}
        showAuth={showAuth}
        setShowAuth={setShowAuth}
      />

      <main className="main-content">
        {showAuth ? (
          <AuthPage
            user={user}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
            onBack={() => setShowAuth(false)}
          />
        ) : showAdmin ? (
          <AdminForm
            onProductAdded={() => {
              setShowAdmin(false);
              setActivePage('shop');
              fetchProducts();
            }}
          />
        ) : activePage === 'order-success' ? (
          <OrderTrackingPage
            order={lastOrder}
            onContinueShopping={() => navigateTo('shop', 'All')}
          />
        ) : (
          <ProductList
            allProducts={products}
            products={filteredProducts}
            addToCart={addToCart}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            showWishlistOnly={showWishlistOnly}
            setShowWishlistOnly={setShowWishlistOnly}
            category={category}
            setCategory={setCategory}
            activePage={activePage}
            navigateTo={navigateTo}
          />
        )}
      </main>

      <footer className="minimal-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>SHOPKART STUDIO</h3>
            <p className="footer-tagline">
              Curated everyday essentials. Minimal design, crafted for lasting quality.
            </p>
            <div className="footer-contact">
              <span>support@shopkart.in</span>
              <span>+91 98253 90920 • Mon–Sat, 10am–7pm</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>EXPLORE</h4>
            <ul className="footer-nav-list">
              <li onClick={() => navigateTo('home')}>Home</li>
              <li onClick={() => navigateTo('shop', 'All')}>Shop All</li>
              <li onClick={() => navigateTo('category')}>Categories</li>
              <li onClick={() => { setShowAdmin(false); setShowAuth(false); setShowWishlistOnly(true); }}>
                Wishlist ({wishlist.length})
              </li>
              <li onClick={() => { setShowAuth(true); setShowAdmin(false); }}>
                {user ? `Account (${user.name})` : 'Sign In / Register'}
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>CLIENT CARE</h4>
            <ul className="footer-nav-list">
              <li>Free Shipping Above ₹999</li>
              <li>7-Day Easy Exchange</li>
              <li>Cash on Delivery Available</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© 2026 ShopKart Studio. All rights reserved.</span>
          <div className="footer-legal">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Shipping Policy</span>
          </div>
        </div>
      </footer>

      {isCartOpen && (
        <CartDrawer
          cart={cart}
          removeFromCart={removeFromCart}
          handleCheckout={handleCheckout}
          setIsCartOpen={setIsCartOpen}
        />
      )}
    </div>
  );
}

export default App;
