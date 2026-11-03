import prisma from "../config/prisma.js";

export async function findAllProductsByProjectId(projectId) {
  const products = await prisma.product.findMany({
    where: { project_id: projectId },
  });
  return products;
}

export async function createProduct(data) {
  const newProduct = await prisma.product.create({
    data: {
      project_id: data.project_id,
      name: data.name,
      brand: data.brand,
      category: data.category,
      price: data.price,
      img_url: data.img_url,
      img_no_bg: data.img_no_bg,
      quantity: data.quantity,
      link: data.link,
    },
  });
  return newProduct;
}

export async function updateProduct(id, data) {
  const updatedProduct = await prisma.product.update({
    where: { id },
    data,
  });
  return updatedProduct;
}

export async function findProductById(id) {
  const product = await prisma.product.findUnique({ where: { id } });
  return product;
}

export async function deleteProduct(id) {
  const deletedProduct = await prisma.product.delete({
    where: { id },
  });
  return deletedProduct;
}
