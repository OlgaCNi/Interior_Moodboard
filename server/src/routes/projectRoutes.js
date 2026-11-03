import { Router } from "express";
import {
  create,
  getAllProjects,
  getTrashedProjects,
  getOneProject,
  renameProject,
  trashProject,
  restoreProject,
  deleteProjectPermanently,
} from "../controllers/projectController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", requireAuth, create);
router.get("/", requireAuth, getAllProjects);
router.get("/trash", requireAuth, getTrashedProjects); // must stay above /:id
router.get("/:id", requireAuth, getOneProject);
router.put("/:id", requireAuth, renameProject);
router.patch("/:id/restore", requireAuth, restoreProject);
router.delete("/:id/permanent", requireAuth, deleteProjectPermanently);
router.delete("/:id", requireAuth, trashProject);

export default router;
