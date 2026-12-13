import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/projects`;
const PRODUCTS_URL = `${import.meta.env.VITE_API_URL}/api/products`;

export async function getAllProducts(projectId, token) {
  const response = await axios.get(`${API_URL}/${projectId}/products`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function createNewProduct(projectId, formData, token) {
  const response = await axios.post(
    `${API_URL}/${projectId}/products`,
    formData,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.data;
}

export async function updateProduct(productId, formData, token) {
  const response = await axios.put(`${PRODUCTS_URL}/${productId}`, formData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function deleteProduct(productId, token) {
  const response = await axios.delete(`${PRODUCTS_URL}/${productId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}
