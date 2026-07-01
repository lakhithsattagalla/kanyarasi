const mongoose = require('mongoose');

const medicineReminderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    medicineName: { type: String, trim: true, required: true },
    dosage: { type: String, trim: true },
    frequency: { type: String, trim: true },
    schedule: [{ type: Date }],
    completed: { type: Boolean, default: false },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MedicineReminder', medicineReminderSchema);
