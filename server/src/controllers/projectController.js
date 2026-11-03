import { createNewProject } from "../services/projectService.js";
import {
  findProjectsByUserId,
  findTrashedProjectsByUserId,
  findProjectById,
  updateProject,
  deleteProjectForever,
} from "../repositories/projectRepository.js";
import { ValidationError } from "../utils/errors.js";

export async function create(req, res) {
  try {
    const result = await createNewProject(req.body, req.userId);
    res.status(201).json(result);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

function addBudget(project) {
  const totalBudget = project.moodboard_items.reduce(
    (sum, item) => sum + Number(item.product.price),
    0,
  );
  return {
    ...project,
    totalBudget,
    itemsCount: project.moodboard_items.length,
  };
}

export async function getAllProjects(req, res) {
  try {
    const projects = await findProjectsByUserId(req.userId);
    res.status(200).json(projects.map(addBudget));
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function getTrashedProjects(req, res) {
  try {
    const projects = await findTrashedProjectsByUserId(req.userId);
    res.status(200).json(projects.map(addBudget));
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function getOneProject(req, res) {
  try {
    const id = Number(req.params.id);
    const project = await findProjectById(id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }
    if (project.deleted_at) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.status(200).json(project);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function renameProject(req, res) {
  try {
    const id = Number(req.params.id);
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    if (!name) {
      throw new ValidationError("Project name is required");
    }
    const project = await findProjectById(id);
    if (!project || project.deleted_at) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }
    const updated = await updateProject(id, { name });
    res.status(200).json(updated);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

// Restore: takes the project out of Trash (deleted_at = null)
export async function restoreProject(req, res) {
  try {
    const id = Number(req.params.id);
    const project = await findProjectById(id);
    if (!project || !project.deleted_at) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }
    await updateProject(id, { deleted_at: null });
    res.status(204).send();
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

// Permanent delete: only projects already in Trash can be removed from the DB
export async function deleteProjectPermanently(req, res) {
  try {
    const id = Number(req.params.id);
    const project = await findProjectById(id);
    if (!project || !project.deleted_at) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }
    await deleteProjectForever(id);
    res.status(204).send();
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

// Soft delete: the project moves to Trash, nothing is removed from the DB
export async function trashProject(req, res) {
  try {
    const id = Number(req.params.id);
    const project = await findProjectById(id);
    if (!project || project.deleted_at) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.user_id !== req.userId) {
      return res.status(403).json({ error: "Access denied" });
    }
    await updateProject(id, { deleted_at: new Date() });
    res.status(204).send();
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}
