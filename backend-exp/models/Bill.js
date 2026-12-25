const mongoose = require('mongoose')

const billSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String, default: 'Other' },
  dueDate: { type: Date, required: true },
  frequency: {
    type: String,
    enum: ['once', 'weekly', 'monthly'],
    default: 'monthly'
  },
  reminderDaysBefore: { type: Number, default: 3 },
  notes: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
  lastReminderSentAt: { type: Date, default: null }
}, { timestamps: true })

module.exports = mongoose.model('Bill', billSchema)