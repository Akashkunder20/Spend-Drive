const cron = require('node-cron')
const Bill = require('../models/Bill')
const { sendBillReminderEmail } = require('./emailService')

const startOfDay = (date) => {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

const advanceDueDate = (date, frequency) => {
  const next = new Date(date)
  if (frequency === 'weekly') next.setDate(next.getDate() + 7)
  if (frequency === 'monthly') next.setMonth(next.getMonth() + 1)
  return next
}

const processBills = async () => {
  const today = startOfDay(new Date())

  try {
    const bills = await Bill.find({ isActive: true }).populate('user', 'name email')

    for (const bill of bills) {
      const due = startOfDay(bill.dueDate)
      const reminderWindowStart = new Date(due)
      reminderWindowStart.setDate(reminderWindowStart.getDate() - bill.reminderDaysBefore)

      const alreadySentToday =
        bill.lastReminderSentAt &&
        startOfDay(bill.lastReminderSentAt).getTime() === today.getTime()

      const withinReminderWindow = today >= reminderWindowStart && today <= due

      if (withinReminderWindow && !alreadySentToday && bill.user?.email) {
        try {
          await sendBillReminderEmail({ to: bill.user.email, name: bill.user.name, bill })
          bill.lastReminderSentAt = new Date()
          await bill.save()
        } catch (emailError) {
          console.error(`Failed to send reminder for bill ${bill._id}:`, emailError.message)
        }
      }

      if (today > due) {
        if (bill.frequency === 'once') {
          bill.isActive = false
        } else {
          bill.dueDate = advanceDueDate(bill.dueDate, bill.frequency)
          bill.lastReminderSentAt = null
        }
        await bill.save()
      }
    }
  } catch (error) {
    console.error('Reminder cron failed:', error.message)
  }
}

const startReminderCron = () => {
  cron.schedule('0 10 * * *', processBills) // daily 10:00 AM server time
  console.log('Bill reminder cron scheduled (daily 10:00 AM)')
}

module.exports = { startReminderCron, processBills }

