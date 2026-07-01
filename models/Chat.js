const mongoose = require('mongoose');

const chatMessageSchema = new mongoose.Schema(
  {
    sender: { type: String, enum: ['user', 'assistant'], required: true },
    message: { type: String, required: true },
    metadata: { type: Object },
  },
  { timestamps: true }
);

const chatSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    messages: [chatMessageSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Chat', chatSchema);
