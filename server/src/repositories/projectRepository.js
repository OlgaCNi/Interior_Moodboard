import prisma from "../config/prisma.js";

export async function createProject(data) {
  const newProject = await prisma.project.create({
    data: {
      user_id: data.user_id,
      name: data.name,
      room_type: data.room_type,
    },
  });
  return newProject;
}

export async function findProjectById(id) {
  const project = await prisma.project.findUnique({
    where: { id },
  });
  return project;
}

export async function findProjectsByUserId(userId) {
  const projects = await prisma.project.findMany({
    where: { user_id: userId, deleted_at: null },
    include: {
      moodboard_items: {
        include: { product: true },
      },
    },
  });
  return projects;
}

export async function findTrashedProjectsByUserId(userId) {
  const projects = await prisma.project.findMany({
    where: { user_id: userId, deleted_at: { not: null } },
    include: {
      moodboard_items: {
        include: { product: true },
      },
    },
  });
  return projects;
}

export async function findExpiredTrashedProjects(cutoff) {
  const projects = await prisma.project.findMany({
    where: { deleted_at: { lt: cutoff } },
    select: { id: true },
  });
  return projects;
}

// Hard delete: no cascade on Project relations, so children go first
export async function deleteProjectForever(id) {
  await prisma.$transaction([
    prisma.moodboardItem.deleteMany({ where: { project_id: id } }),
    prisma.product.deleteMany({ where: { project_id: id } }),
    prisma.project.delete({ where: { id } }),
  ]);
}

export async function updateProject(id, data) {
  const updatedProject = await prisma.project.update({
    where: { id },
    data,
  });
  return updatedProject;
}
