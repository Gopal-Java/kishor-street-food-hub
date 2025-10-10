const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  name: String,
  date: String,
  time: String,
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
