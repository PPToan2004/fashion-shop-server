const express = require('express')
const productsController = require("@/app/controllers/products.controller");
const upload = require("@/middlewares/upload")


const router = express.Router();

router.get("/list", productsController.get);
router.get("/list/:id", productsController.show);
router.post("/create", productsController.create);
router.put("/update/:id", upload.array("images"), productsController.update);
router.delete("/delete/:id", productsController.destroy);


module.exports = router