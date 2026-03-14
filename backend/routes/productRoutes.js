import express from "express";
import Product from "../models/Product.js";
import EMIPlan from "../models/EMIPlan.js";

const router = express.Router();

/* GET ALL PRODUCTS */

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* GET SINGLE PRODUCT */

router.get("/:slug", async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const emiPlans = await EMIPlan.find({
      productSlug: req.params.slug,
    });

    res.json({
      product,
      emiPlans,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
