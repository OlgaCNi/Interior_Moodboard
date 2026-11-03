import prisma from "../config/prisma.js";

export async function createUser(data) {
  const newUser = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password_hash: data.password_hash,
    },
  });
  return newUser;
}

export async function findUserByEmail(email) {
  const user = await prisma.user.findUnique({
    where: { email },
  });
  return user;
}
