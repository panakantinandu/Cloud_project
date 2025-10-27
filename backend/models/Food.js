import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  expiryDate: Date,
  donorName: String,
  imageUrl: String,
  status: { type: String, default: "available" }
});

export default mongoose.model("Food", foodSchema);
