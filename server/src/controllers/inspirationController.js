import {
  findAllInspirationByUserId,
  createInspiration,
  findInspirationById,
  deleteInspiration,
} from "../repositories/inspirationRepository.js";

const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|webp|gif);base64,/;

function isValidSrc(src) {
  if (typeof src !== "string" || !src) return false;
  if (IMAGE_DATA_URL.test(src)) return true;
  try {
    const { protocol } = new URL(src);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

export async function getAll(req, res) {
  try {
    const images = await findAllInspirationByUserId(req.userId);
    res.status(200).json(images);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function create(req, res) {
  try {
    const { src } = req.body;
    if (!isValidSrc(src)) {
      return res.status(400).json({ error: "Invalid image source" });
    }

    const result = await createInspiration({ user_id: req.userId, src });
    res.status(201).json(result);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function toDelete(req, res) {
  try {
    const imageId = Number(req.params.imageId);
    const image = await findInspirationById(imageId);
    if (!image) {
      return res.status(404).json({ error: "Image not found" });
    }
    if (image.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const result = await deleteInspiration(imageId);
    res.status(200).json(result);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}
