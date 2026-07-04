const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: {
      type: String,
      required: function() {
        return !this.googleId;
      }
    },
    isVerified: { type: Boolean, default: false },
    verificationCode: { type: String },
    verificationExpires: { type: Date },
    googleId: { type: String, unique: true, sparse: true },
    phone: { type: String, trim: true },
    location: { type: String, trim: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    healthTimeline: [
      {
        date: { type: Date, default: Date.now },
        title: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    emergencyContacts: [
      {
        name: { type: String, trim: true },
        phone: { type: String, trim: true },
        relationship: { type: String, trim: true },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
