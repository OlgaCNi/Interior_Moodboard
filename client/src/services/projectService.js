import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/projects`;

export async function createNewProject(formData, token) {
  const response = await axios.post(API_URL, formData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function getAllProjects(token) {
  const response = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function getTrashedProjects(token) {
  const response = await axios.get(`${API_URL}/trash`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function getOneProject(id, token) {
  const response = await axios.get(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function renameProject(id, name, token) {
  const response = await axios.put(
    `${API_URL}/${id}`,
    { name },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}

// Takes the project out of Trash (204, no body)
export async function restoreProject(id, token) {
  await axios.patch(
    `${API_URL}/${id}/restore`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
}

// Hard delete from Trash: removes the project from the DB (204, no body)
export async function deleteProjectPermanently(id, token) {
  await axios.delete(`${API_URL}/${id}/permanent`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

// Soft delete: the server moves the project to Trash (204, no body)
export async function deleteProject(id, token) {
  await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
