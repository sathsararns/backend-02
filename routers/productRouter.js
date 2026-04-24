import express from "express";
import {
  createProduct,
    deleteProduct,
    getAllProducts,
    getProductById,
    updateProduct
} from "../controllers/productController.js";   

const productRouter = express.Router();

productRouter.post("/", createProduct)

export default productRouter;