import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { user } from '../models/users.js'
import { userID } from '../middleware/authMiddleware.js'

// ✅ REGISTER USER
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body

  try {
    // Check if user already exists
    const existingUser = await user.findOne({ email })
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists'
      })
    }

    // Hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Create new user
    const newUser = await user.create({
      name,
      email,
      password: hashedPassword
    })

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: newUser
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    })
  }
}

// ✅ LOGIN USER
export const loginUser = async (req, res) => {
  const { email, password } = req.body

  try {
    const existingUser = await user.findOne({ email })

    if (!existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User not found'
      })
    }

    // compare password
    const isMatch = await bcrypt.compare(password, existingUser.password)

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    res.json({
      success: true,
      message: 'Login successful',
      user: existingUser
    })

  } catch (error) {
    console.error(error)  // 👈 IMPORTANT
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
}

// ✅ GET PROFILE
export const getProfile = async (req, res) => {
  const userid = await userID(req, res)

  try {
    const userProfile = await user.findById(userid)

    res.json({
      success: true,
      message: 'Profile fetched successfully',
      userProfile
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    })
  }
}


// ✅ UPDATE PROFILE
export const updateProfile = async (req, res) => {
  const userid = await userID(req, res)
  const { name, email } = req.body

  try {
    const userProfile = await user.findByIdAndUpdate(
      userid,
      { name, email },
      { new: true }
    )

    res.json({
      success: true,
      message: 'Profile updated successfully',
      userProfile
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    })
  }
}