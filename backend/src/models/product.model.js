import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    // small features: ["fast", "secure", "HD", "lifetime"]
    features: {
      type: [String],
      default: [],
    },
  },

  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
