import express from 'express'
import { getProfile, updateProfile, loginUser,registerUser } from '../controllers/userController.js'

const router = express()
router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/', getProfile)
router.put('/', updateProfile)


export default router

//get http://localhost:5000/api/users/
//put http://localhost:5000/api/users/
