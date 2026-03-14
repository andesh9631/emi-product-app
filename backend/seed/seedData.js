import mongoose from "mongoose";
import Product from "../models/Product.js";
import EMIPlan from "../models/EMIPlan.js";

const MONGO_URL = "mongodb://127.0.0.1:27017/emi-products";

const products = [
  {
    name: "iPhone 17 Pro",
    brand: "Apple",
    slug: "iphone-17-pro",
    variants: [
      {
        color: "Orange",
        storage: "256GB",
        price: 129000,
        mrp: 139000,
        image: "iphone-orange.png",
      },
      {
        color: "Blue",
        storage: "512GB",
        price: 139000,
        mrp: 149000,
        image: "iphone-blue.png",
      },
      {
        color: "Black",
        storage: "1TB",
        price: 149000,
        mrp: 159000,
        image: "iphone-black.png",
      },
    ],
  },

  {
    name: "Samsung S24 Ultra",
    brand: "Samsung",
    slug: "samsung-s24-ultra",
    variants: [
      {
        color: "Gold",
        storage: "256GB",
        price: 119000,
        mrp: 129000,
        image: "s24-gold.png",
      },
      {
        color: "Black",
        storage: "512GB",
        price: 129000,
        mrp: 139000,
        image: "s24-black.png",
      },
      {
        color: "Silver",
        storage: "1TB",
        price: 139000,
        mrp: 149000,
        image: "s24-silver.png",
      },
    ],
  },

  {
    name: "OnePlus 13",
    brand: "OnePlus",
    slug: "oneplus-13",
    variants: [
      {
        color: "White",
        storage: "256GB",
        price: 65000,
        mrp: 70000,
        image: "oneplus-white.png",
      },
      {
        color: "Green",
        storage: "512GB",
        price: 72000,
        mrp: 78000,
        image: "oneplus-green.png",
      },
      {
        color: "Black",
        storage: "1TB",
        price: 82000,
        mrp: 89000,
        image: "oneplus-black.png",
      },
    ],
  },
];

const emiPlans = [
  /* iPhone EMI */

  {
    productSlug: "iphone-17-pro",
    months: 3,
    monthlyPayment: 44967,
    interestRate: 0,
    cashback: 7500,
  },
  {
    productSlug: "iphone-17-pro",
    months: 6,
    monthlyPayment: 22483,
    interestRate: 0,
    cashback: 7500,
  },
  {
    productSlug: "iphone-17-pro",
    months: 12,
    monthlyPayment: 11242,
    interestRate: 0,
    cashback: 7500,
  },
  {
    productSlug: "iphone-17-pro",
    months: 24,
    monthlyPayment: 5621,
    interestRate: 0,
    cashback: 7500,
  },
  {
    productSlug: "iphone-17-pro",
    months: 36,
    monthlyPayment: 4297,
    interestRate: 10.5,
    cashback: 7500,
  },
  {
    productSlug: "iphone-17-pro",
    months: 48,
    monthlyPayment: 3385,
    interestRate: 10.5,
    cashback: 7500,
  },
  {
    productSlug: "iphone-17-pro",
    months: 60,
    monthlyPayment: 2842,
    interestRate: 10.5,
    cashback: 7500,
  },

  /* Samsung EMI */

  {
    productSlug: "samsung-s24-ultra",
    months: 3,
    monthlyPayment: 39667,
    interestRate: 0,
    cashback: 1000,
  },
  {
    productSlug: "samsung-s24-ultra",
    months: 6,
    monthlyPayment: 19833,
    interestRate: 0,
    cashback: 1000,
  },
  {
    productSlug: "samsung-s24-ultra",
    months: 12,
    monthlyPayment: 9917,
    interestRate: 0,
    cashback: 1000,
  },
  {
    productSlug: "samsung-s24-ultra",
    months: 24,
    monthlyPayment: 4958,
    interestRate: 0,
    cashback: 1000,
  },
  {
    productSlug: "samsung-s24-ultra",
    months: 36,
    monthlyPayment: 3950,
    interestRate: 10.5,
    cashback: 1000,
  },
  {
    productSlug: "samsung-s24-ultra",
    months: 48,
    monthlyPayment: 3200,
    interestRate: 10.5,
    cashback: 1000,
  },
  {
    productSlug: "samsung-s24-ultra",
    months: 60,
    monthlyPayment: 2700,
    interestRate: 10.5,
    cashback: 1000,
  },

  /* OnePlus EMI */

  {
    productSlug: "oneplus-13",
    months: 3,
    monthlyPayment: 21667,
    interestRate: 0,
    cashback: 800,
  },
  {
    productSlug: "oneplus-13",
    months: 6,
    monthlyPayment: 10833,
    interestRate: 0,
    cashback: 800,
  },
  {
    productSlug: "oneplus-13",
    months: 12,
    monthlyPayment: 5417,
    interestRate: 0,
    cashback: 800,
  },
  {
    productSlug: "oneplus-13",
    months: 24,
    monthlyPayment: 2708,
    interestRate: 0,
    cashback: 800,
  },
  {
    productSlug: "oneplus-13",
    months: 36,
    monthlyPayment: 2300,
    interestRate: 10.5,
    cashback: 800,
  },
  {
    productSlug: "oneplus-13",
    months: 48,
    monthlyPayment: 1850,
    interestRate: 10.5,
    cashback: 800,
  },
  {
    productSlug: "oneplus-13",
    months: 60,
    monthlyPayment: 1600,
    interestRate: 10.5,
    cashback: 800,
  },
];

async function seedData() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB Connected");

    await Product.deleteMany();
    await EMIPlan.deleteMany();

    console.log("Old data removed");

    await Product.insertMany(products);
    await EMIPlan.insertMany(emiPlans);

    console.log("Database seeded");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seedData();
