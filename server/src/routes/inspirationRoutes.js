import { Router } from "express";
import { getAll, create, toDelete } from "../controllers/inspirationController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", requireAuth, getAll);
router.post("/", requireAuth, create);
router.delete("/:imageId", requireAuth, toDelete);

export default router;
