import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import productRoutes from "./routers/product.route.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173,https://connections-frontend-tau.vercel.app/",
      "https://connections-frontend-tau.vercel.app/",
    ],
  }),
);

app.use(express.json());

// API key middleware
app.use((req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (apiKey !== process.env.API_KEY) {
    return res.status(403).json({ error: "Forbidden. Invalid API Key" });
  }

  next();
});

// ✅ product routes
app.use("/api/v1/products", productRoutes);

// root route
app.get("/", (req, res) => {
  res.send("API running");
});

// Connect MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

const PORT = process.env.PORT || 10000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
