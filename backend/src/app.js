import express from "express";
import productRoutes from "./routers/product.route.js";

const app = express();

app.use(express.json());

// ✅ THIS LINE IS CRITICAL
app.use("/api/v1/products", productRoutes);

export default app;
