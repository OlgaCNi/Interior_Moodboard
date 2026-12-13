import { ValidationError } from "./errors.js";

export default function parseId(value, name = "id") {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    throw new ValidationError(`Invalid ${name}`);
  }
  return id;
}
