import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllUsers = async () => {
  return prisma.user.findMany();   // ❌ remove include
};

export const getUserById = async (id: number) => {
  return prisma.user.findUnique({
    where: { id },                 // ❌ remove include
  });
};

export const createUser = async (data: { name: string; email: string }) => {
  return prisma.user.create({ data });
};

export const updateUser = async (id: number, data: any) => {
  return prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteUser = async (id: number) => {
  return prisma.user.delete({
    where: { id },
  });
};
