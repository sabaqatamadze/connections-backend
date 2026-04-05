import express from "express";
import productRoutes from "./routers/product.route.js";

const app = express();

app.use(express.json());

// product routes
app.use("/api/v1/products", productRoutes);

// root route (optional)
app.get("/", (req, res) => {
  res.send("API running");
});

export default app;
