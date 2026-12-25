const mongoose = require('mongoose')

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    amount: {
      type: Number,
      required: true,
      min: 0
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    date: {
      type: Date,
      required: true
    },

    paymentMethod: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      trim: true,
      default: ''
    },

    // Receipt / bill attachment
    attachment: {
      fileName: {
        type: String,
        default: ''
      },

      filePath: {
        type: String,
        default: ''
      },

      fileType: {
        type: String,
        default: ''
      },

      fileSize: {
        type: Number,
        default: 0
      }
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Expense', expenseSchema)