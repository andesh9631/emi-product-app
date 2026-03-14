import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import productRoutes from "./routes/productRoutes.js";

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Routes */
app.use("/api/products", productRoutes);

/* MongoDB Connection */
mongoose
  .connect("mongodb://127.0.0.1:27017/emi-products")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* Server */
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
