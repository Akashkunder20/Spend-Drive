const Bill = require('../models/Bill')

const createBill = async (req, res) => {
  try {
    const { title, amount, category, dueDate, frequency, reminderDaysBefore, notes } = req.body

    if (!title || amount === undefined || !dueDate) {
      return res.status(400).json({
        message: 'Please provide title, amount, and due date'
      })
    }

    const bill = await Bill.create({
      user: req.user,
      title,
      amount,
      category,
      dueDate,
      frequency,
      reminderDaysBefore,
      notes
    })

    res.status(201).json({ message: 'Bill reminder created', bill })
  } catch (error) {
    res.status(500).json({ message: 'Failed to create bill', error: error.message })
  }
}

const getBills = async (req, res) => {
  try {
    const bills = await Bill.find({ user: req.user }).sort({ dueDate: 1 })
    res.json({ bills })
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch bills', error: error.message })
  }
}

const getBillById = async (req, res) => {
  try {
    const bill = await Bill.findOne({ _id: req.params.id, user: req.user })
    if (!bill) return res.status(404).json({ message: 'Bill not found' })
    res.json({ bill })
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch bill', error: error.message })
  }
}

const updateBill = async (req, res) => {
  try {
    const bill = await Bill.findOne({ _id: req.params.id, user: req.user })
    if (!bill) return res.status(404).json({ message: 'Bill not found' })

    const { title, amount, category, dueDate, frequency, reminderDaysBefore, notes, isActive } = req.body

    bill.title = title ?? bill.title
    bill.amount = amount ?? bill.amount
    bill.category = category ?? bill.category
    bill.dueDate = dueDate ?? bill.dueDate
    bill.frequency = frequency ?? bill.frequency
    bill.reminderDaysBefore = reminderDaysBefore ?? bill.reminderDaysBefore
    bill.notes = notes ?? bill.notes
    bill.isActive = isActive ?? bill.isActive

    await bill.save()
    res.json({ message: 'Bill updated', bill })
  } catch (error) {
    res.status(500).json({ message: 'Failed to update bill', error: error.message })
  }
}

const deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findOneAndDelete({ _id: req.params.id, user: req.user })
    if (!bill) return res.status(404).json({ message: 'Bill not found' })
    res.json({ message: 'Bill deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete bill', error: error.message })
  }
}

module.exports = { createBill, getBills, getBillById, updateBill, deleteBill }