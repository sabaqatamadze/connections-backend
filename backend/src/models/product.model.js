import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    basePrice: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ["rent", "buy", "subscription"],
      required: true,
    },
    features: [
      {
        name: String,
        price: Number,
        included: Boolean,
      },
    ],
  },
  { timestamps: true }
);

// ✅ THIS IS WHAT YOU EXPORT
export const Product = mongoose.model("Product", productSchema);
