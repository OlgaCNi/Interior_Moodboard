import { registerUser, loginUser } from "../services/authService.js";

export async function register(req, res) {
  try {
    const result = await registerUser(req.body);
    res.status(201).json(result);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}

export async function login(req, res) {
  try {
    const result = await loginUser(req.body);
    res.status(200).json(result);
  } catch (error) {
    const status = error.statusCode || 500;
    console.error(error);
    res.status(status).json({ error: error.message });
  }
}
