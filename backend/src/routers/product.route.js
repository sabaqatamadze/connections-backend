import express from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const router = express.Router();

router.post("/", createProduct); // POST /products
router.get("/", getProducts); // GET /products
router.get("/:id", getProduct); // GET /products/:id
router.put("/:id", updateProduct); // PUT /products/:id
router.delete("/:id", deleteProduct); // DELETE /products/:id

export default router;
