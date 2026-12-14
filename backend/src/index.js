import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import productRoutes from "./routers/product.route.js";

dotenv.config();

const app = express();

const corsOptions = {
  origin: [
    "https://connectionsge.com",
    "https://www.connectionsge.com",
    "https://connections-frontend-tau.vercel.app",
    "http://localhost:5173",
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
};

app.use(cors(corsOptions));

// Handle preflight requests before API key middleware
app.options(/.*/, cors(corsOptions));

app.use(express.json());

// API key middleware
app.use((req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (apiKey !== process.env.API_KEY) {
    return res.status(403).json({
      error: "Forbidden. Invalid API Key",
    });
  }

  next();
});

// Product routes
app.use("/api/v1/products", productRoutes);

// Root route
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
