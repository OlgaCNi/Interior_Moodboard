import {
  findAllProductsByProjectId,
  createProduct,
  findProductById,
  updateProduct,
  deleteProduct,
} from "../repositories/productRepository.js";
import { findProjectById } from "../repositories/projectRepository.js";
import { removeBackground } from "../utils/removeBackground.js";
import parseId from "../utils/parseId.js";
import handleError from "../utils/handleError.js";

export async function getAllProducts(req, res) {
  try {
    const projectId = parseId(req.params.id);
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
    handleError(res.error);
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

    const { name, brand, category, link, img_url } = req.body;
    const price = Number(req.body.price);
    const quantity = Number(req.body.quantity);
    const isText = (value) => typeof value === "string" && value.trim() !== "";
    if (![name, brand, category, link, img_url].every(isText)) {
      return res
        .status(400)
        .json({ error: "name, brand, category, link, img_url are required" });
    }
    if (!Number.isFinite(price) || price < 0) {
      return res.status(400).json({ error: "Invalid price" });
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: "Invalid quantity" });
    }

    let imgNoBg = null;
    try {
      imgNoBg = await removeBackground(img_url);
    } catch (bgError) {
      console.error("Background removal failed:", bgError.message);
    }

    const result = await createProduct({
      ...req.body,
      project_id: projectId,
      img_no_bg: imgNoBg,
      price,
      quantity,
    });
    res.status(201).json(result);
  } catch (error) {
    handleError(res, error);
  }
}

export async function update(req, res) {
  try {
    const productId = parseId(req.params.productId);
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

    const { name, brand, category, img_url, link } = req.body;
    const price = Number(req.body.price);
    const quantity = Number(req.body.quantity);
    const isText = (value) => typeof value === "string" && value.trim() !== "";

    if (![name, brand, category, img_url, link].every(isText)) {
      return res
        .status(400)
        .json({ error: "name, brand, category, link, img_url are required" });
    }
    if (!Number.isFinite(price) || price < 0) {
      return res.status(400).json({ error: "Invalid price" });
    }
    if (!Number.isInteger(quantity) || quantity < 0) {
      return res.status(400).json({ error: "Invalid quantity" });
    }
    let imgNoBg = product.img_no_bg;
    if (img_url !== product.img_url) {
      imgNoBg = null;
      try {
        imgNoBg = await removeBackground(img_url);
      } catch (bgError) {
        console.error("Background removal failed:", bgError.message);
      }
    }

    const result = await updateProduct(productId, {
      name,
      brand,
      category,
      price,
      img_url,
      quantity,
      link,
      img_no_bg: imgNoBg,
    });
    res.status(200).json(result);
  } catch (error) {
    handleError(res, error);
  }
}

export async function toDelete(req, res) {
  try {
    const productId = parseId(req.params.productId);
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
    handleError(res, error);
  }
}
