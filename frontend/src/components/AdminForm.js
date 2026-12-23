import React, { useState } from 'react';
import API_BASE_URL from '../config';

function AdminForm({ onProductAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Electronics',
    price: '',
    rating: 4.5,
    image: '',
    description: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, price: Number(formData.price) })
      });

      const data = await response.json();

      if (response.ok) {
        alert('Product published successfully!');
        setFormData({
          name: '',
          category: 'Electronics',
          price: '',
          rating: 4.5,
          image: '',
          description: ''
        });
        onProductAdded();
      } else {
        alert('Backend Error: ' + (data.error || 'Could not save product. Check MongoDB connection.'));
      }
    } catch (err) {
      alert('Network Error: Make sure your backend server is running on port 5000.');
    }
  };

  return (
    <div className="admin-card">
      <h2>Add New Product to Store</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <input
          type="text"
          placeholder="Product Title"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <select
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        >
          <option value="Electronics">Electronics</option>
          <option value="Wearables">Wearables</option>
          <option value="Fashion">Fashion</option>
          <option value="Computers">Computers</option>
        </select>
        <input
          type="number"
          placeholder="Price (₹)"
          required
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL (https://...)"
          required
          value={formData.image}
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        />
        <textarea
          placeholder="Short Description"
          required
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
        <button type="submit" className="primary-btn">Publish Product</button>
      </form>
    </div>
  );
}

export default AdminForm;
