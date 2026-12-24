import express from 'express'
import { signup, login } from '../controllers/userController.js'


const router = express.Router()

router.post("/user/signup",signup)
router.post("/user/login",login)

export default router

