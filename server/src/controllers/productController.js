import {
  findAllProductsByProjectId,
  createProduct,
  findProductById,
  updateProduct,
  deleteProduct,
} from "../repositories/productRepository.js";
import { findProjectById } from "../repositories/projectRepository.js";
import { removeBackground } from "../utils/removeBackground.js";

export async function getAllProducts(req, res) {
  try {
    const projectId = Number(req.params.id);
    const project = await findProjectById(projectId);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const products = await findAllProductsByProjectId(projectId);
    res.status(200).json(products);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function create(req, res) {
  try {
    const projectId = Number(req.params.id);
    const project = await findProjectById(projectId);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    let imgNoBg = null;
    try {
      imgNoBg = await removeBackground(req.body.img_url);
    } catch (bgError) {
      console.error("Background removal failed:", bgError.message);
    }

    const result = await createProduct({
      ...req.body,
      project_id: projectId,
      img_no_bg: imgNoBg,
      price: Number(req.body.price),
      quantity: Number(req.body.quantity),
    });
    res.status(201).json(result);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function update(req, res) {
  try {
    const productId = Number(req.params.productId);
    const product = await findProductById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const project = await findProjectById(product.project_id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const { name, brand, category, price, img_url, quantity, link } = req.body;

    const result = await updateProduct(productId, {
      name,
      brand,
      category,
      price,
      img_url,
      quantity,
      link,
    });
    res.status(200).json(result);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function toDelete(req, res) {
  try {
    const productId = Number(req.params.productId);
    const product = await findProductById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const project = await findProjectById(product.project_id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const result = await deleteProduct(productId);
    res.status(200).json(result);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}
