import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/projects`;
const ITEM_URL = `${import.meta.env.VITE_API_URL}/api/moodboard`;

export async function getAllMoodboardItems(projectId, token) {
  const response = await axios.get(`${API_URL}/${projectId}/moodboard`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function createMoodboardItem(projectId, productId, token) {
  const response = await axios.post(
    `${API_URL}/${projectId}/moodboard`,
    { product_id: productId },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.data;
}

export async function updateMoodboardItem(itemId, data, token) {
  const response = await axios.put(`${ITEM_URL}/${itemId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function removeMoodboardItem(itemId, token) {
  const response = await axios.delete(`${ITEM_URL}/${itemId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}
