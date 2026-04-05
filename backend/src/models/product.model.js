import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    features: [
      {
        name: String,
      },
    ],
  },
  { timestamps: true },
);

// ✅ THIS IS WHAT YOU EXPORT
export const Product = mongoose.model("Product", productSchema);
