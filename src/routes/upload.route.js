const express = require('express')
const upload = require('@/middlewares/upload')

const uploadController = require('@/app/controllers/upload.controller')
const router = express.Router();
router.post("/",upload.single("file"),uploadController.create)

module.exports = router