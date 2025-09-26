import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  name: { type: String, required: true },
  spare: { type: String, default: "none" },
  code: { type: String, required: true },
  price: { type: Number, default: 0 },
  category: { type: String, required: true },
  mode: { type: String, required: true },
  speed: { type: Number, default: 0 },
  copies: { type: Number, default: 0 },
  type: { type: String, required: true },
  image: { type: String, required: true },
});

const stockModel =
  mongoose.models.stock || mongoose.model("stock", stockSchema);
export default stockModel;
