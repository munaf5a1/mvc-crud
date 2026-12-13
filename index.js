const express = require('express')

const { connectMongoDb } = require('./connection');

const productRoutes =  require('./routes/productRoutes');

const PORT = 8082;

const DBurl="mongodb+srv://munaf5a1:aFMLH57Ok0RnzBGs@cluster0.aelcpio.mongodb.net/Ecommerce?appName=Cluster0" 

connectMongoDb(DBurl);
const app = express();

app.use(express.json());

app.use('/api/products', productRoutes);

app.listen(PORT, () => {
  console.log("Server Started");
});