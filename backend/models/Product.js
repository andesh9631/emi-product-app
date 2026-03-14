import mongoose from "mongoose";

const variantSchema = new mongoose.Schema({
  color: String,
  storage: String,
  price: Number,
  mrp: Number,
  image: String,
});

const productSchema = new mongoose.Schema({
  name: String,
  slug: String,
  brand: String,
  variants: [variantSchema],
});

const Product = mongoose.model("Product", productSchema);

export default Product;
