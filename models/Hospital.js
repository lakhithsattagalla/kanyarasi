const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    location: {
      lat: { type: Number },
      lng: { type: Number },
    },
    rating: { type: Number, default: 0 },
    phone: { type: String, trim: true },
    openingHours: { type: String, trim: true },
    type: { type: String, enum: ['private', 'government', 'emergency', 'trauma'], default: 'private' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hospital', hospitalSchema);
