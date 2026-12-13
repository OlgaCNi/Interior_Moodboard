import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/auth`;

export async function registerUser(formData) {
  const response = await axios.post(`${API_URL}/register`, formData);
  return response.data;
}

export async function loginUser(formData) {
  const response = await axios.post(`${API_URL}/login`, formData);
  return response.data;
}
