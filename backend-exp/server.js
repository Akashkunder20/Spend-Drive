const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const expenseRoutes = require('./routes/expenseRoutes')
const userRoutes = require('./routes/userRoutes')
const billRoutes = require('./routes/billRoutes')
const { startReminderCron } = require('./services/reminderCron')
const path = require('path')

const app = express()

// Connect to MongoDB
connectDB()

// Middleware
app.use(cors())
app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/expenses', expenseRoutes)
app.use('/api/users', userRoutes)
app.use('/api/bills', billRoutes)

app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'))
)

// Test route
app.get('/', (req, res) => {
  res.json({
    message: 'Expense Tracker Backend is running'
  })
})


const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running`)
  startReminderCron()
})