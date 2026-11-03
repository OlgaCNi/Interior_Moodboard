import { Router } from "express";
import { update, remove } from "../controllers/moodboardController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.put("/:itemId", requireAuth, update);
router.delete("/:itemId", requireAuth, remove);

export default router;
