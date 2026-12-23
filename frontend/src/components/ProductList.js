import React, { useState } from 'react';

const STUDIO_ICONS = {
  Electronics:
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'><rect width='240' height='240' fill='%231c1c1c'/><path d='M75 135v-18a45 45 0 0 1 90 0v18' fill='none' stroke='%23e5e7eb' stroke-width='10' stroke-linecap='round'/><rect x='60' y='125' width='24' height='46' rx='10' fill='%23ffffff'/><rect x='156' y='125' width='24' height='46' rx='10' fill='%23ffffff'/></svg>",
  Fashion:
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'><rect width='240' height='240' fill='%231c1c1c'/><path d='M48 155c32 0 48-42 78-42 22 0 34 22 66 25v22H48z' fill='%23d1d5db'/><rect x='46' y='158' width='148' height='12' rx='6' fill='%23ffffff'/></svg>",
  Wearables:
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'><rect width='240' height='240' fill='%231c1c1c'/><rect x='104' y='45' width='32' height='150' rx='6' fill='%236b7280'/><circle cx='120' cy='120' r='38' fill='%23111111' stroke='%23ffffff' stroke-width='6'/><path d='M120 102v20l14 8' fill='none' stroke='%23ffffff' stroke-width='4' stroke-linecap='round'/></svg>",
  Computers:
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'><rect width='240' height='240' fill='%231c1c1c'/><rect x='58' y='68' width='124' height='82' rx='8' fill='%23111111' stroke='%23e5e7eb' stroke-width='5'/><path d='M42 156h156l-12 14H54z' fill='%23ffffff'/></svg>",
  All:
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'><rect width='240' height='240' fill='%231c1c1c'/><rect x='65' y='65' width='48' height='48' rx='8' fill='%23ffffff'/><rect x='127' y='65' width='48' height='48' rx='8' fill='%239ca3af'/><rect x='65' y='127' width='48' height='48' rx='8' fill='%239ca3af'/><rect x='127' y='127' width='48' height='48' rx='8' fill='%23ffffff'/></svg>"
};

const TRENDING_CATEGORIES = [
  { label: 'Electronics', filterValue: 'Electronics' },
  { label: 'Shoe', filterValue: 'Fashion' },
  { label: 'Watch', filterValue: 'Wearables' },
  { label: 'Computers', filterValue: 'Computers' },
  { label: 'All Styles', filterValue: 'All' }
];

function ProductList({
  allProducts = [],
  products,
  addToCart,
  wishlist = [],
  toggleWishlist,
  showWishlistOnly,
  setShowWishlistOnly,
  category,
  setCategory,
  activePage,
  navigateTo
}) {
  // Specific sidebar filter states
  const [maxPrice, setMaxPrice] = useState(100000);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');

  // Auto-extract brand names from the first word of product titles
  const availableBrands = Array.from(
    new Set(
      allProducts
        .map((p) => p.name?.trim().split(' ')[0])
        .filter((b) => b && b.length > 2)
    )
  );

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const getCategoryImage = (filterValue) => {
    if (filterValue === 'All') {
      const lastItem = allProducts[allProducts.length - 1];
      return lastItem?.image || STUDIO_ICONS.All;
    }
    const found = allProducts.find((p) => p.category === filterValue && p.image);
    return found?.image || STUDIO_ICONS[filterValue] || STUDIO_ICONS.All;
  };

  const getCategoryCount = (filterValue) => {
    if (filterValue === 'All') return allProducts.length;
    return allProducts.filter((p) => p.category === filterValue).length;
  };

  // Apply all specific filters + sorting
  const processedProducts = [...products]
    .filter((item) => {
      const price = Number(item.price) || 0;
      if (price > maxPrice) return false;
      if (selectedBrands.length > 0) {
        const itemBrand = item.name?.trim().split(' ')[0];
        if (!selectedBrands.includes(itemBrand)) return false;
      }
      if (minRating > 0 && (Number(item.rating) || 4.5) < minRating) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
      if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
      if (sortBy === 'rating') return (Number(b.rating) || 0) - (Number(a.rating) || 0);
      return 0;
    });

  const hasActiveFilters =
    category !== 'All' ||
    maxPrice < 100000 ||
    selectedBrands.length > 0 ||
    minRating > 0;

  const resetAllFilters = () => {
    setCategory('All');
    setMaxPrice(100000);
    setSelectedBrands([]);
    setMinRating(0);
    setSortBy('featured');
  };

  function renderProductGrid(itemsToRender) {
    return (
      <div className="product-grid">
        {itemsToRender.length === 0 ? (
          <div className="empty-state-box">
            <p>No products match your specific filter criteria.</p>
            {hasActiveFilters && (
              <button className="reset-inline-btn" onClick={resetAllFilters}>
                Reset All Filters
              </button>
            )}
          </div>
        ) : (
          itemsToRender.map((product) => {
            const price = Number(product.price) || 0;
            const isWishlisted = wishlist.some((item) => item._id === product._id);

            return (
              <div key={product._id} className="product-card">
                <div className="product-img-wrapper">
                  <button
                    type="button"
                    className={isWishlisted ? 'card-wish-btn active' : 'card-wish-btn'}
                    onClick={() => toggleWishlist(product)}
                    aria-label="Save to wishlist"
                  >
                    {isWishlisted ? '♥' : '♡'}
                  </button>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = STUDIO_ICONS.All;
                    }}
                  />
                </div>

                <div className="product-info">
                  <div className="card-meta-row">
                    <span className="product-category">{product.category}</span>
                    <span className="card-rating">★ {product.rating || 4.5}</span>
                  </div>
                  <h3 className="product-title" title={product.name}>
                    {product.name}
                  </h3>
                  <p className="product-desc">{product.description}</p>

                  <div className="product-bottom-row">
                    <span className="product-price">
                      ₹{price.toLocaleString('en-IN')}.00
                    </span>
                    <button className="add-btn" onClick={() => addToCart(product)}>
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    );
  }

  // Dedicated WISHLIST View
  if (showWishlistOnly) {
    return (
      <section className="collection-section">
        <div className="collection-header">
          <h2 className="editorial-heading">Saved Wishlist ({products.length})</h2>
          <button
            className="reset-filter-link"
            onClick={() => setShowWishlistOnly(false)}
          >
            ← Back to Store
          </button>
        </div>
        {renderProductGrid(products)}
      </section>
    );
  }

  // Dedicated CATEGORY Page
  if (activePage === 'category') {
    return (
      <section className="trending-section">
        <h2 className="editorial-heading">Shop by Category</h2>
        <p className="editorial-subtext">
          Select a curated department to explore its collection
        </p>

        <div className="trending-grid">
          {TRENDING_CATEGORIES.map((item) => (
            <div
              key={item.label}
              className="trending-tile"
              onClick={() => navigateTo('shop', item.filterValue)}
            >
              <div className="trending-img-box">
                <img
                  src={getCategoryImage(item.filterValue)}
                  alt={item.label}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = STUDIO_ICONS[item.filterValue] || STUDIO_ICONS.All;
                  }}
                />
              </div>
              <span className="trending-label">{item.label}</span>
              <span className="trending-count">
                {getCategoryCount(item.filterValue)} items
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Dedicated SHOP Page with Full Left Filter Sidebar
  if (activePage === 'shop') {
    return (
      <section className="shop-page-wrapper">
        <h2 className="editorial-heading">
          {category === 'All' ? 'Shop All Collection' : `${category} Collection`}
        </h2>

        <div className="shop-layout">
          {/* Left Filter Sidebar */}
          <aside className="filter-sidebar">
            <div className="sidebar-top">
              <h3>FILTERS</h3>
              {hasActiveFilters && (
                <button className="sidebar-reset" onClick={resetAllFilters}>
                  CLEAR ALL
                </button>
              )}
            </div>

            {/* 1. Department / Category Filter */}
            <div className="filter-group">
              <h4>CATEGORY</h4>
              {['All', 'Electronics', 'Wearables', 'Fashion', 'Computers'].map((cat) => (
                <label key={cat} className="filter-option-row">
                  <input
                    type="radio"
                    name="categoryFilter"
                    checked={category === cat}
                    onChange={() => setCategory(cat)}
                  />
                  <span className="option-text">{cat}</span>
                  <span className="option-count">({getCategoryCount(cat)})</span>
                </label>
              ))}
            </div>

            {/* 2. Interactive Price Slider */}
            <div className="filter-group">
              <div className="price-label-row">
                <h4>MAX PRICE</h4>
                <span className="price-cap-value">
                  ₹{maxPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="price-slider"
              />
              <div className="slider-bounds">
                <span>₹1,000</span>
                <span>₹1,00,000+</span>
              </div>
            </div>

            {/* 3. Brand Multi-Select Checkboxes */}
            {availableBrands.length > 0 && (
              <div className="filter-group">
                <h4>BRAND</h4>
                {availableBrands.map((brand) => (
                  <label key={brand} className="filter-option-row">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                    />
                    <span className="option-text">{brand}</span>
                  </label>
                ))}
              </div>
            )}

            {/* 4. Customer Rating Filter */}
            <div className="filter-group">
              <h4>CUSTOMER RATING</h4>
              {[
                { label: '4.5★ & Above', val: 4.5 },
                { label: '4.0★ & Above', val: 4.0 },
                { label: 'All Ratings', val: 0 }
              ].map((r) => (
                <label key={r.val} className="filter-option-row">
                  <input
                    type="radio"
                    name="ratingFilter"
                    checked={minRating === r.val}
                    onChange={() => setMinRating(r.val)}
                  />
                  <span className="option-text">{r.label}</span>
                </label>
              ))}
            </div>
          </aside>

          {/* Right Product Results Column */}
          <div className="shop-results-col">
            <div className="results-topbar">
              <span className="results-count">
                Showing <strong>{processedProducts.length}</strong> of {products.length} items
              </span>

              <div className="sort-box">
                <label htmlFor="sortSelect">Sort by:</label>
                <select
                  id="sortSelect"
                  className="minimal-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="active-chips-row">
                {category !== 'All' && (
                  <span className="filter-chip" onClick={() => setCategory('All')}>
                    Category: {category} ×
                  </span>
                )}
                {maxPrice < 100000 && (
                  <span className="filter-chip" onClick={() => setMaxPrice(100000)}>
                    Under ₹{maxPrice.toLocaleString('en-IN')} ×
                  </span>
                )}
                {selectedBrands.map((b) => (
                  <span key={b} className="filter-chip" onClick={() => toggleBrand(b)}>
                    Brand: {b} ×
                  </span>
                ))}
                {minRating > 0 && (
                  <span className="filter-chip" onClick={() => setMinRating(0)}>
                    {minRating}★ & above ×
                  </span>
                )}
              </div>
            )}

            {renderProductGrid(processedProducts)}
          </div>
        </div>
      </section>
    );
  }

  // Default HOME Page
  return (
    <div className="editorial-wrapper">
      <section className="trending-section">
        <h2 className="editorial-heading">Trending Category</h2>
        <div className="trending-grid">
          {TRENDING_CATEGORIES.map((item) => (
            <div
              key={item.label}
              className="trending-tile"
              onClick={() => navigateTo('shop', item.filterValue)}
            >
              <div className="trending-img-box">
                <img
                  src={getCategoryImage(item.filterValue)}
                  alt={item.label}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = STUDIO_ICONS[item.filterValue] || STUDIO_ICONS.All;
                  }}
                />
              </div>
              <span className="trending-label">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="collection-section">
        <h2 className="editorial-heading">Featured Collection</h2>
        {renderProductGrid(products.slice(0, 4))}

        <div className="view-all-row">
          <button
            className="outline-shop-btn"
            onClick={() => navigateTo('shop', 'All')}
          >
            Explore & Filter All {allProducts.length} Products →
          </button>
        </div>
      </section>
    </div>
  );
}

export default ProductList;
