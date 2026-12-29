const Expense = require('../models/Expense')


// Create Expense
const createExpense = async (req, res) => {
  try {
    const {
      title,
      amount,
      category,
      date,
      paymentMethod,
      description
    } = req.body

    if (
      !title ||
      amount === undefined ||
      !category ||
      !date ||
      !paymentMethod
    ) {
      return res.status(400).json({
        message: 'Please provide all required expense fields'
      })
    }

   const expense = await Expense.create({
  user: req.user,
  title,
  amount,
  category,
  date,
  paymentMethod,
  description,

  attachment: req.file
    ? {
        fileName: req.file.originalname,
        filePath: `uploads/receipts/${req.file.filename}`,
        fileType: req.file.mimetype,
        fileSize: req.file.size
      }
    : {}
})

    res.status(201).json({
      message: 'Expense created successfully',
      expense
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to create expense',
      error: error.message
    })
  }
}


// Get Expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user
    }).sort({ date: -1 })

    res.json({
      expenses
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch expenses',
      error: error.message
    })
  }
}


// Get Single Expense
const getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user
    })

    if (!expense) {
      return res.status(404).json({
        message: 'Expense not found'
      })
    }

    res.json({
      expense
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch expense',
      error: error.message
    })
  }
}


// Update Expense
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user
    })

    if (!expense) {
      return res.status(404).json({
        message: 'Expense not found'
      })
    }

    const {
      title,
      amount,
      category,
      date,
      paymentMethod,
      description
    } = req.body

    expense.title = title ?? expense.title
    expense.amount = amount ?? expense.amount
    expense.category = category ?? expense.category
    expense.date = date ?? expense.date
    expense.paymentMethod =
      paymentMethod ?? expense.paymentMethod
    expense.description =
      description ?? expense.description

    await expense.save()

    res.json({
      message: 'Expense updated successfully',
      expense
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update expense',
      error: error.message
    })
  }
}


// Delete Expense
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.user
    })

    if (!expense) {
      return res.status(404).json({
        message: 'Expense not found'
      })
    }

    res.json({
      message: 'Expense deleted successfully'
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete expense',
      error: error.message
    })
  }
}


module.exports = {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense
}