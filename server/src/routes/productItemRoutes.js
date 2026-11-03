import { Router } from "express";
import { update, toDelete } from "../controllers/productController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.put("/:productId", requireAuth, update);
router.delete("/:productId", requireAuth, toDelete);

export default router;
