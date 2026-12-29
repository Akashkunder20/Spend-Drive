const express = require('express')
const rateLimit = require('express-rate-limit')

const {
  registerUser,
  loginUser
} = require('../controllers/authController')

const router = express.Router()

// 10 attempts per IP every 15 minutes, counted separately for each route
const createLimiter = () => rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: 'Too many attempts. Please try again in 15 minutes.' }
})

// Register
router.post('/register', createLimiter(), registerUser)

// Login
router.post('/login', createLimiter(), loginUser)

module.exports = router