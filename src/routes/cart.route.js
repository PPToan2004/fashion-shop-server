const express = require('express')
const cartController = require('@/app/controllers/cart.controller')
const authMiddleWare = require('@/middlewares/auth')
const router = express.Router();

router.get('/list',authMiddleWare,cartController.show)
router.post('/create',authMiddleWare,cartController.create);
router.patch('/update',authMiddleWare,cartController.update);
router.delete('/delete/:productId',authMiddleWare,cartController.deleteProductInCart);

module.exports = router