const express = require('express')

const {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense
} = require('../controllers/expenseController')

const protect = require('../middleware/authMiddleware')
const upload = require('../middleware/uploadMiddleware')

const router = express.Router()

// Create expense with optional attachment
router.post(
  '/',
  protect,
  upload.single('attachment'),
  createExpense
)

// Get all expenses
router.get('/', protect, getExpenses)

// Get single expense
router.get('/:id', protect, getExpenseById)

// Update expense
router.put('/:id', protect, updateExpense)

// Delete expense
router.delete('/:id', protect, deleteExpense)

module.exports = router