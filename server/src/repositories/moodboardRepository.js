import prisma from "../config/prisma.js";

export async function findAllItemsByProjectId(projectId) {
  const items = await prisma.moodboardItem.findMany({
    where: { project_id: projectId },
  });
  return items;
}

export async function createMoodboardItem(data) {
  const newItem = await prisma.moodboardItem.create({
    data: {
      project_id: data.project_id,
      product_id: data.product_id,
      height: data.height,
      width: data.width,
      x_position: data.x_position,
      y_position: data.y_position,
      z_index: data.z_index,
    },
  });
  return newItem;
}

export async function updateMoodboardItem(id, data) {
  const updateItem = await prisma.moodboardItem.update({
    where: { id },
    data,
  });
  return updateItem;
}

export async function findItemById(itemId) {
  const item = await prisma.moodboardItem.findUnique({
    where: { id: itemId },
  });
  return item;
}

export async function removeMoodboardItem(id) {
  const removeItem = await prisma.moodboardItem.delete({
    where: { id },
  });
  return removeItem;
}
