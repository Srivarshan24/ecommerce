import React, { useState } from 'react';

function Navbar({
  search,
  setSearch,
  cartCount,
  setIsCartOpen,
  showAdmin,
  setShowAdmin,
  wishlistCount,
  showWishlistOnly,
  setShowWishlistOnly,
  activePage,
  navigateTo,
  user,
  showAuth,
  setShowAuth
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="top-utility-bar">
        <div className="utility-left">
          <span>✉ support@shopkart.in</span>
          <span>📞 +91 98253 90920</span>
        </div>
        <div className="utility-right">
          <span>Free shipping. Easy Exchange Available.</span>
          <span>200/- Advance Required For Confirmation</span>
        </div>
      </div>

      <nav className="main-navbar">
        <div className="brand-mark" onClick={() => navigateTo('home')}>
          SHOPKART<span>STUDIO</span>
        </div>

        <ul className="center-nav-links">
          <li
            className={!showAdmin && !showWishlistOnly && !showAuth && activePage === 'home' ? 'active' : ''}
            onClick={() => navigateTo('home')}
          >
            HOME
          </li>
          <li
            className={!showAdmin && !showWishlistOnly && !showAuth && activePage === 'shop' ? 'active' : ''}
            onClick={() => navigateTo('shop', 'All')}
          >
            SHOP
          </li>
          <li
            className={!showAdmin && !showWishlistOnly && !showAuth && activePage === 'category' ? 'active' : ''}
            onClick={() => navigateTo('category')}
          >
            CATEGORY
          </li>
        </ul>

        <div className="nav-icon-actions">
          {/* Compact Inline Search Pill */}
          <div className={searchOpen || search ? 'inline-search-pill expanded' : 'inline-search-pill'}>
            <button
              type="button"
              className="inline-search-trigger"
              title="Search"
              onClick={() => {
                setSearchOpen(!searchOpen);
                if (!searchOpen && activePage !== 'shop') {
                  navigateTo('shop', 'All');
                }
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.65" y1="16.65" x2="21" y2="21" />
              </svg>
            </button>

            {(searchOpen || search) && (
              <>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  autoFocus
                />
                {search && (
                  <button
                    type="button"
                    className="inline-clear-x"
                    onClick={() => setSearch('')}
                  >
                    ✕
                  </button>
                )}
              </>
            )}
          </div>

          {/* Add Product (+) */}
          <button
            className="icon-action-btn"
            title={showAdmin ? 'Back to Store' : 'Add Product'}
            onClick={() => {
              setShowWishlistOnly(false);
              setShowAuth(false);
              setShowAdmin(!showAdmin);
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          </button>

          {/* User Account / Login Icon */}
          <button
            className="icon-action-btn"
            title={user ? `Account (${user.name})` : 'Sign In'}
            onClick={() => {
              setShowAdmin(false);
              setShowWishlistOnly(false);
              setShowAuth(!showAuth);
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            {user && <span className="user-online-dot" />}
          </button>

          {/* Wishlist Heart */}
          <button
            className="icon-action-btn"
            title="Wishlist"
            onClick={() => {
              setShowAdmin(false);
              setShowAuth(false);
              setShowWishlistOnly(!showWishlistOnly);
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={showWishlistOnly ? '#ffffff' : 'none'}
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlistCount > 0 && <span className="icon-badge">{wishlistCount}</span>}
          </button>

          {/* Shopping Bag */}
          <button
            className="icon-action-btn"
            title="Shopping Bag"
            onClick={() => setIsCartOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="icon-badge">{cartCount}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
