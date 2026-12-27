const express = require('express');

const ProductModel = require('../models/products');

const {createProduct, getAllProducts, deleteProduct, updateProduct} = require("../controllers/productController")

const router = express.Router();

// Add a product
router.post("/", createProduct);

// get all products

router.get("", getAllProducts);

// Update Product

router.put("/:id", updateProduct);

// Delete Product

router.delete("/:id", deleteProduct);


module.exports = router