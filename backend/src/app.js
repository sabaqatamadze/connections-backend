import express from "express";

const app = express();

app.use(express.json());

import productRoutes from "./routers/product.route.js";

import userRoutes from "./routers/user.route.js";

app.use("/api/v1/products", productRoutes);

app.use("/api/v1/users", userRoutes);

// route : http://localhost:4000/api/v1/users/register

export default app;

// route example: http://localhost:4000/api/v1/products
// POST to create product
// GET to fetch products
