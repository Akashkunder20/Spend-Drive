const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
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
app.set('trust proxy', 1) // for one proxy, such as Render's
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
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
app.use((err, req, res, next) => {
  console.error(err)

  if (err.name === 'MulterError') {
    const message = err.code === 'LIMIT_FILE_SIZE'
      ? 'File must be 5 MB or smaller'
      : 'Upload failed'
    return res.status(400).json({ message })
  }

  if (err.message.startsWith('Only JPG')) {
    return res.status(400).json({ message: err.message })
  }

  const status = err.status || 500
  res.status(status).json({
    message: status < 500 ? 'Invalid request' : 'Server error'
  })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running`)
  startReminderCron()
})

// node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"