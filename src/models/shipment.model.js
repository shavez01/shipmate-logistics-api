const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const shipmentSchema = new mongoose.Schema({
  trackingId: { type: String, default: uuidv4 },
  sender: String,
  receiver: String,
  origin: String,
  destination: String,
  status: {
    type: String,
    enum: ['Created', 'In Transit', 'Out for Delivery', 'Delivered'],
    default: 'Created'
  },
  history: [
    {
      status: String,
      updatedAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Shipment', shipmentSchema);