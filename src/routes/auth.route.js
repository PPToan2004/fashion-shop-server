const router = require('express').Router()
const authController = require('@/app/controllers/auth.controller')
const authMiddleWare = require('@/middlewares/auth')


router.post('/register',authController.register)
router.post('/login',authController.login)
router.get('/me',authMiddleWare,authController.get)

module.exports = router