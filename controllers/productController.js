const ProductModel = require("../models/products");

async function createProduct(req, res) {
  try {
    console.log("Request body:", req.body);

    const product = new ProductModel({
      name: req.body.name,
      brand: req.body.brand,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: "Product validation failed",
        errors: err.errors,
      });
    }
    res.status(500).json({ message: err.message });
  }
}

async function getAllProducts(req, res){
  let products = await ProductModel.find();
  res.send(products);
}

async function updateProduct(req, res){
  const updatedProduct = await ProductModel.findByIdAndUpdate(req.params.id, {
    name: req.body.name,
  });
  res.send(updatedProduct);
}

async function deleteProduct (req, res){
  const deletedProduct = await ProductModel.findByIdAndDelete(req.params.id);
  res.send(deletedProduct);
}

module.exports = {
    createProduct,
    getAllProducts,
    deleteProduct,
    updateProduct
}