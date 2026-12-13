import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/inspiration`;

export async function getInspirationImages(token) {
  const response = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function addInspirationImage(src, token) {
  const response = await axios.post(
    API_URL,
    { src },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}

export async function deleteInspirationImage(imageId, token) {
  const response = await axios.delete(`${API_URL}/${imageId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}
