import { Router } from "express";
import {
  getAllProducts,
  create,
  update,
} from "../controllers/productController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/:id/products", requireAuth, getAllProducts);
router.post("/:id/products", requireAuth, create);

export default router;
