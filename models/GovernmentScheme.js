const mongoose = require('mongoose');

const governmentSchemeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    eligibility: { type: String, trim: true },
    benefits: { type: String, trim: true },
    documents: { type: String, trim: true },
    applicationProcess: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GovernmentScheme', governmentSchemeSchema);
