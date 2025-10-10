
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory database
let orders = [];
let bookings = [];

app.get('/', (req, res) => {
  res.send('Restaurant API running (in-memory DB)');
});


// Order routes
app.post('/api/orders', (req, res) => {
  const order = {
    ...req.body,
    status: 'Pending',
    createdAt: new Date(),
    id: Date.now().toString() + Math.random().toString(36).slice(2)
  };
  orders.unshift(order);
  res.status(201).json(order);
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.patch('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const { status, amount } = req.body;
  const order = orders.find(o => o.id === id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  if (status !== undefined) order.status = status;
  if (amount !== undefined) order.amount = amount;
  res.json(order);
});

// Booking routes
app.post('/api/bookings', (req, res) => {
  const booking = {
    ...req.body,
    status: 'Pending',
    createdAt: new Date(),
    id: Date.now().toString() + Math.random().toString(36).slice(2)
  };
  bookings.unshift(booking);
  res.status(201).json(booking);
});

app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

app.patch('/api/bookings/:id', (req, res) => {
  const { id } = req.params;
  const { status, amount } = req.body;
  const booking = bookings.find(b => b.id === id);
  if (!booking) return res.status(404).json({ error: 'Booking not found' });
  if (status !== undefined) booking.status = status;
  if (amount !== undefined) booking.amount = amount;
  res.json(booking);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (in-memory DB)`);
});
