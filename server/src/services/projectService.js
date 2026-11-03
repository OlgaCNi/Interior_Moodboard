import {
  createProject,
  findExpiredTrashedProjects,
  deleteProjectForever,
} from "../repositories/projectRepository.js";
import { ValidationError } from "../utils/errors.js";

const TRASH_RETENTION_DAYS = 30;

export async function createNewProject(data, userId) {
  const { name, roomType } = data;
  if (!name) {
    throw new ValidationError("Project name is required");
  }
  if (!roomType) {
    throw new ValidationError("Project room type is required");
  }
  return createProject({ name, room_type: roomType, user_id: userId });
}

// Permanently removes projects that have been in Trash for over 30 days
export async function purgeExpiredTrash() {
  const cutoff = new Date(
    Date.now() - TRASH_RETENTION_DAYS * 24 * 60 * 60 * 1000,
  );
  const expired = await findExpiredTrashedProjects(cutoff);
  for (const { id } of expired) {
    await deleteProjectForever(id);
  }
  return expired.length;
}
