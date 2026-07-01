const mongoose = require('mongoose');

const healthReportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    symptoms: { type: String, required: true },
    summary: { type: String, required: true },
    riskLevel: { type: String, required: true },
    hospitals: [
      {
        name: String,
        address: String,
        distance: String,
        phone: String,
      },
    ],
    schemes: [
      {
        title: String,
        eligibility: String,
        benefits: String,
      },
    ],
    recommendations: { type: String, required: true },
    doctorReferral: { type: String },
    generatedAt: { type: Date, default: Date.now },
    pdfUrl: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('HealthReport', healthReportSchema);
