import { Router } from "express";
import { getAllItems, create } from "../controllers/moodboardController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/:id/moodboard", requireAuth, getAllItems);
router.post("/:id/moodboard", requireAuth, create);

export default router;
