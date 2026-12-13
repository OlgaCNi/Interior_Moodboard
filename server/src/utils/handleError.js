import { AppError } from "./errors.js";

export default function handleError(res, error) {
  console.error(error);
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ error: error.message });
  }
  res.status(500).json({ error: "Internal server error" });
}
