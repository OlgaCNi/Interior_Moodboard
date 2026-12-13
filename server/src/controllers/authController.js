import { registerUser, loginUser } from "../services/authService.js";
import handleError from "../utils/handleError.js";

export async function register(req, res) {
  try {
    const result = await registerUser(req.body);
    res.status(201).json(result);
  } catch (error) {
    handleError(res, error);
  }
}

export async function login(req, res) {
  try {
    const result = await loginUser(req.body);
    res.status(200).json(result);
  } catch (error) {
    handleError(res, error);
  }
}
