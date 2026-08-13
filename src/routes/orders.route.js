const express = require('express')
const ordersController = require("@/app/controllers/orders.controller");
const authMiddleWare = require('@/middlewares/auth')

const router = express.Router()

router.get('/list',authMiddleWare,ordersController.show)
router.post('/create',authMiddleWare,ordersController.create)
router.post('/momo-callback',ordersController.momoCallback)

module.exports = router