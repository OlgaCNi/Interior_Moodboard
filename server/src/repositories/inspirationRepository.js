import prisma from "../config/prisma.js";

export async function findAllInspirationByUserId(userId) {
  const images = await prisma.inspirationImage.findMany({
    where: { user_id: userId },
    orderBy: { created_at: "asc" },
  });
  return images;
}

export async function createInspiration(data) {
  const newImage = await prisma.inspirationImage.create({
    data: {
      user_id: data.user_id,
      src: data.src,
    },
  });
  return newImage;
}

export async function findInspirationById(id) {
  const image = await prisma.inspirationImage.findUnique({ where: { id } });
  return image;
}

export async function deleteInspiration(id) {
  const deletedImage = await prisma.inspirationImage.delete({ where: { id } });
  return deletedImage;
}
