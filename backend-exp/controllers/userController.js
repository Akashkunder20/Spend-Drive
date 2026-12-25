const User = require('../models/User')
const bcrypt = require('bcryptjs')

// Get logged-in user's profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user).select('-password')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    res.json({
      user
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    })
  }
}


// Update profile preferences
const updateProfile = async (req, res) => {
  try {
   const { name, phone, currency } = req.body

    const user = await User.findById(req.user)
    

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }
    if (name !== undefined) {
  user.name = name
}

    if (phone !== undefined) {
      user.phone = phone
    }

    if (currency !== undefined) {
      user.currency = currency
    }

    await user.save()

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        currency: user.currency
      }
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    })
  }
}


// Change password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: 'Please provide current and new password'
      })
    }

    const user = await User.findById(req.user)

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    const passwordCorrect = await bcrypt.compare(
      currentPassword,
      user.password
    )

    if (!passwordCorrect) {
      return res.status(401).json({
        message: 'Current password is incorrect'
      })
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    )

    user.password = hashedPassword

    await user.save()

    res.json({
      message: 'Password changed successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    })
  }
}


module.exports = {
  getProfile,
  updateProfile,
  changePassword
}