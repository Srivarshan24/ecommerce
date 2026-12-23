require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('Error: MONGO_URI environment variable is not set.');
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB Atlas (test -> items)!'))
  .catch((err) => console.error('MongoDB Connection Error:', err.message));

const itemSchema = new mongoose.Schema({
  type: { type: String, default: 'product' }, // 'product' | 'order' | 'user'
  name: String,
  email: String,
  password: String,
  category: String,
  price: Number,
  rating: Number,
  image: String,
  description: String,
  items: Array,
  totalAmount: Number,
  createdAt: { type: Date, default: Date.now }
});

const Item = mongoose.model('Item', itemSchema);

const recommendedProducts = [
  {
    type: 'product',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    category: 'Electronics',
    price: 24990,
    rating: 4.8,
    image: '',
    description:
      'Industry-leading noise cancellation with 30-hour battery life and crystal-clear hands-free calling.'
  },
  {
    type: 'product',
    name: 'Apple iPhone 15 (128 GB) - Black',
    category: 'Electronics',
    price: 69900,
    rating: 4.7,
    image: '',
    description: 'Dynamic Island, 48MP Main camera with 2x Telephoto, and A16 Bionic chip.'
  },
  {
    type: 'product',
    name: 'Samsung Galaxy Watch 6 Classic',
    category: 'Wearables',
    price: 18999,
    rating: 4.5,
    image: '',
    description:
      'Rotating bezel, advanced sleep coaching, heart rate monitoring, and sapphire crystal glass.'
  },
  {
    type: 'product',
    name: 'Noise ColorFit Pro 5 Max Smartwatch',
    category: 'Wearables',
    price: 3999,
    rating: 4.3,
    image: '',
    description:
      '1.96-inch AMOLED display, Bluetooth calling, VO2 Max tracking, and 7-day battery.'
  },
  {
    type: 'product',
    name: 'Nike Air Max 270 Running Shoes',
    category: 'Fashion',
    price: 11495,
    rating: 4.6,
    image: '',
    description:
      'Lightweight breathable mesh upper with large Max Air heel unit for all-day comfort.'
  },
  {
    type: 'product',
    name: 'Classic Aviator Polarized Sunglasses',
    category: 'Fashion',
    price: 1499,
    rating: 4.4,
    image: '',
    description: '100% UV400 protection lenses with durable lightweight metal frame.'
  },
  {
    type: 'product',
    name: 'Apple MacBook Air M2 (13.6-inch)',
    category: 'Computers',
    price: 89900,
    rating: 4.9,
    image: '',
    description:
      'Supercharged by M2 chip, 8GB unified memory, 256GB SSD, and 18-hour battery life.'
  },
  {
    type: 'product',
    name: 'Keychron K2 Wireless Mechanical Keyboard',
    category: 'Computers',
    price: 7499,
    rating: 4.7,
    image: '',
    description:
      'Compact 75% layout, hot-swappable tactile switches, RGB backlight, and Mac/Windows support.'
  }
];

// Health check for Render
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'ShopKart Studio Backend' });
});

// GET all products from 'test.items'
app.get('/api/products', async (req, res) => {
  try {
    let products = await Item.find({ type: 'product' });

    if (products.length === 0) {
      await Item.insertMany(recommendedProducts);
      products = await Item.find({ type: 'product' });
    }

    res.json(products);
  } catch (err) {
    console.error('GET error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST new product into 'test.items'
app.post('/api/products', async (req, res) => {
  try {
    const product = new Item({
      type: 'product',
      name: req.body.name,
      category: req.body.category,
      price: Number(req.body.price),
      rating: req.body.rating ?? 4.5,
      image: req.body.image || '',
      description: req.body.description
    });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error('POST product error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST new order into 'test.items'
app.post('/api/orders', async (req, res) => {
  try {
    const order = new Item({
      type: 'order',
      name: req.body.name,
      items: req.body.items,
      totalAmount: Number(req.body.totalAmount),
      email: req.body.email
    });
    await order.save();
    res.status(201).json({ message: 'Order placed successfully' });
  } catch (err) {
    console.error('POST order error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST Sign Up (saves user in test.items with type: 'user')
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    const existingUser = await Item.findOne({ type: 'user', email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    const newUser = new Item({
      type: 'user',
      name,
      email: email.toLowerCase(),
      password
    });
    await newUser.save();

    res.status(201).json({
      user: { _id: newUser._id, name: newUser.name, email: newUser.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const user = await Item.findOne({
      type: 'user',
      email: email.toLowerCase(),
      password
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    res.json({
      user: { _id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
