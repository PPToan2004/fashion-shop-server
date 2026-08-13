const express = require('express')
const lookBookController = require('@/app/controllers/lookBook.controller')
const router = express.Router();

router.get('/list',lookBookController.get)
router.get('/list/:slug',lookBookController.show)


module.exports = router