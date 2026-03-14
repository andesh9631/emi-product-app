import mongoose from "mongoose";

const emiPlanSchema = new mongoose.Schema({
  productSlug: String,
  months: Number,
  monthlyPayment: Number,
  interestRate: Number,
  cashback: Number,
});

const EMIPlan = mongoose.model("EMIPlan", emiPlanSchema);

export default EMIPlan;
