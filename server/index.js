const express = require('express');
const cors = require('cors');

const app = express();
const allowedOrigins = (process.env.CLIENT_ORIGINS || '').split(',').map(value => value.trim()).filter(Boolean);
app.use(cors(allowedOrigins.length ? { origin: allowedOrigins } : undefined));
app.use(express.json({ limit: '100kb' }));

let orders = [];
let bookings = [];
let menus = [
  { id: 'biryani', name: 'Biryani', bengaliName: 'বিরিয়ানি', description: 'Aromatic rice with tender meat, potatoes and Bengali spices.', category: 'Rice', price: 180, image: '', available: true },
  { id: 'noodles', name: 'Noodles', bengaliName: 'নুডলস', description: 'Stir-fried noodles with vegetables and choice of chicken or paneer.', category: 'Chinese', price: 110, image: '', available: true },
  { id: 'momo', name: 'Momo', bengaliName: 'মোমো', description: 'Juicy steamed dumplings served with spicy chutney.', category: 'Snacks', price: 120, image: '', available: true },
  { id: 'moglai-paratha', name: 'Moglai Paratha', bengaliName: 'মোগলাই পরোটা', description: 'Crispy paratha stuffed with egg and seasoned mince.', category: 'Snacks', price: 90, image: '', available: true },
  { id: 'rumali-roti', name: 'Rumali Roti', bengaliName: 'রুমালি রুটি', description: 'Soft, thin roti perfect with curries.', category: 'Bread', price: 40, image: '', available: true },
  { id: 'chicken-curry', name: 'Chicken Curry', bengaliName: 'চিকেন কারি', description: 'Traditional Bengali chicken curry with aromatic spices.', category: 'Curry', price: 160, image: '', available: true },
  { id: 'paneer-masala', name: 'Paneer Masala', bengaliName: 'পনির মাসালা', description: 'Paneer cooked in rich, spicy masala gravy.', category: 'Curry', price: 140, image: '', available: true },
  { id: 'egg-roll', name: 'Egg Roll', bengaliName: 'ডিম রোল', description: 'Paratha rolled with egg, vegetables and tangy sauce.', category: 'Snacks', price: 60, image: '', available: true },
  { id: 'fish-fry', name: 'Fish Fry', bengaliName: 'ফিশ ফ্রাই', description: 'Crispy Bengali-style fried fish fillet.', category: 'Fry', price: 130, image: '', available: true }
];

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'kishore2025';
const makeId = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const requireAdmin = (req, res, next) => {
  if (req.header('x-admin-password') !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

app.get('/', (req, res) => res.send('Restaurant API running'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'kishore-restaurant-api' }));

app.post('/api/admin/login', (req, res) => {
  if (req.body.password !== ADMIN_PASSWORD) return res.status(401).json({ error: 'Incorrect password.' });
  res.json({ authenticated: true });
});

app.get('/api/menu', (req, res) => {
  const includeUnavailable = req.query.admin === 'true';
  res.json(includeUnavailable ? menus : menus.filter(item => item.available));
});

app.post('/api/menu', requireAdmin, (req, res) => {
  const { name, bengaliName = '', description = '', category = 'Other', price, image = '', available = true } = req.body;
  if (!name || !String(name).trim()) return res.status(400).json({ error: 'Menu name is required.' });
  if (!Number.isFinite(Number(price)) || Number(price) < 0) return res.status(400).json({ error: 'Valid price is required.' });
  const item = { id: makeId('menu'), name: String(name).trim(), bengaliName: String(bengaliName).trim(), description: String(description).trim(), category: String(category).trim(), price: Number(price), image: String(image).trim(), available: Boolean(available) };
  menus.push(item);
  res.status(201).json(item);
});

app.patch('/api/menu/:id', requireAdmin, (req, res) => {
  const item = menus.find(menuItem => menuItem.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Menu item not found.' });
  const allowed = ['name', 'bengaliName', 'description', 'category', 'price', 'image', 'available'];
  allowed.forEach(field => {
    if (req.body[field] !== undefined) item[field] = field === 'price' ? Number(req.body[field]) : req.body[field];
  });
  if (!item.name || !String(item.name).trim()) return res.status(400).json({ error: 'Menu name is required.' });
  if (!Number.isFinite(item.price) || item.price < 0) return res.status(400).json({ error: 'Valid price is required.' });
  res.json(item);
});

app.delete('/api/menu/:id', requireAdmin, (req, res) => {
  const index = menus.findIndex(menuItem => menuItem.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Menu item not found.' });
  const removed = menus.splice(index, 1)[0];
  res.json(removed);
});

app.post('/api/orders', (req, res) => {
  const { customerName, phone, items } = req.body;
  if (!customerName || !String(customerName).trim()) return res.status(400).json({ error: 'Customer name is required.' });
  if (!/^\d{10}$/.test(String(phone || '').replace(/\D/g, '').slice(-10))) return res.status(400).json({ error: 'A valid 10-digit phone number is required.' });
  if (!Array.isArray(items) || !items.length) return res.status(400).json({ error: 'At least one menu item is required.' });
  if (items.some(item => !item.food || !Number.isInteger(Number(item.quantity)) || Number(item.quantity) < 1)) return res.status(400).json({ error: 'Invalid order items.' });
  const order = { ...req.body, status: 'Pending', createdAt: new Date(), id: makeId('order') };
  orders.unshift(order);
  res.status(201).json(order);
});
app.get('/api/orders', requireAdmin, (req, res) => res.json(orders));
app.patch('/api/orders/:id', requireAdmin, (req, res) => {
  const order = orders.find(record => record.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  if (req.body.status !== undefined) order.status = req.body.status;
  if (req.body.amount !== undefined) order.amount = Number(req.body.amount);
  res.json(order);
});

app.post('/api/bookings', (req, res) => {
  const { name, date, time } = req.body;
  if (!name || !date || !time) return res.status(400).json({ error: 'Name, date and time are required.' });
  const booking = { ...req.body, status: 'Pending', createdAt: new Date(), id: makeId('booking') };
  bookings.unshift(booking);
  res.status(201).json(booking);
});
app.get('/api/bookings', requireAdmin, (req, res) => res.json(bookings));
app.patch('/api/bookings/:id', requireAdmin, (req, res) => {
  const booking = bookings.find(record => record.id === req.params.id);
  if (!booking) return res.status(404).json({ error: 'Booking not found' });
  if (req.body.status !== undefined) booking.status = req.body.status;
  if (req.body.amount !== undefined) booking.amount = Number(req.body.amount);
  res.json(booking);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
