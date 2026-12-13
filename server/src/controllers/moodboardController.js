import {
  findAllItemsByProjectId,
  createMoodboardItem,
  updateMoodboardItem,
  findItemById,
  removeMoodboardItem,
} from "../repositories/moodboardRepository.js";
import { findProjectById } from "../repositories/projectRepository.js";
import { findProductById } from "../repositories/productRepository.js";
import parseId from "../utils/parseId.js";
import handleError from "../utils/handleError.js";

export async function getAllItems(req, res) {
  try {
    const projectId = parseId(req.params.id);
    const project = await findProjectById(projectId);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const items = await findAllItemsByProjectId(projectId);
    res.status(200).json(items);
  } catch (error) {
    handleError(res, error);
  }
}

export async function create(req, res) {
  try {
    const projectId = parseId(req.params.id);
    const project = await findProjectById(projectId);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const productId = parseId(req.body.product_id, "product_id");
    const product = await findProductById(productId);
    if (!product || product.project_id !== projectId) {
      return res.status(404).json({ error: "Product not found" });
    }

    const result = await createMoodboardItem({
      project_id: projectId,
      product_id: productId,
      height: 100,
      width: 100,
      x_position: 100,
      y_position: 100,
      z_index: 0,
    });
    res.status(201).json(result);
  } catch (error) {
    handleError(res, error);
  }
}

export async function update(req, res) {
  try {
    const itemId = parseId(req.params.itemId);
    const item = await findItemById(itemId);
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    const project = await findProjectById(item.project_id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const { x_position, y_position, width, height, z_index } = req.body;
    const result = await updateMoodboardItem(itemId, {
      x_position,
      y_position,
      width,
      height,
      z_index,
    });
    res.status(200).json(result);
  } catch (error) {
    handleError(res, error);
  }
}

export async function remove(req, res) {
  try {
    const itemId = parseId(req.params.itemId);
    const item = await findItemById(itemId);
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    const project = await findProjectById(item.project_id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const result = await removeMoodboardItem(itemId);
    res.status(200).json(result);
  } catch (error) {
    handleError(res, error);
  }
}
