const express = require('express')
const categoriesController = require("@/app/controllers/categories.controller")


const router = express.Router();

router.post("/create",categoriesController.create)
router.get("/list",categoriesController.get);
router.get("/list/:slug",categoriesController.show)
router.put("/update/:id",categoriesController.update)
router.delete("/delete/:id",categoriesController.destroy)


module.exports = router