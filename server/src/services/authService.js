import { createUser, findUserByEmail } from "../repositories/userRepository.js";
import {
  ValidationError,
  ConflictError,
  AuthenticationError,
} from "../utils/errors.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function registerUser(
  data,
  deps = { createUser, findUserByEmail },
) {
  const { name, password } = data;
  const email = String(data.email ?? "")
    .trim()
    .toLowerCase();
  if (!name) {
    throw new ValidationError("Name is required");
  }
  if (!email || !email.includes("@")) {
    throw new ValidationError("Wrong email format");
  }
  if (!password || password.length < 8) {
    throw new ValidationError(
      "The password length must be at least 8 characters",
    );
  }

  const existingUser = await deps.findUserByEmail(email);
  if (existingUser) {
    throw new ConflictError("Email already registered");
  }

  const passwordHash = await hashPassword(password);

  const newUser = await deps.createUser({
    name,
    email,
    password_hash: passwordHash,
  });

  const token = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET, {
    expiresIn: "3h",
  });

  return {
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
    token,
  };
}

export async function loginUser(data, deps = { findUserByEmail, bcrypt }) {
  const { password } = data;
  const email = String(data.email ?? "")
    .trim()
    .toLowerCase();
  if (!email || !password) {
    throw new ValidationError("Email and password are required");
  }

  const user = await deps.findUserByEmail(email);
  if (!user) {
    throw new AuthenticationError("Invalid email or password");
  }

  const passwordIsValid = await deps.bcrypt.compare(
    password,
    user.password_hash,
  );
  if (!passwordIsValid) {
    throw new AuthenticationError("Invalid email or password");
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
    expiresIn: "3h",
  });

  return {
    user: { id: user.id, name: user.name, email: user.email },
    token,
  };
}

async function hashPassword(password) {
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
}
