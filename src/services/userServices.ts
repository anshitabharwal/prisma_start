import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllUsers =() => {
  return prisma.user.findMany();   // ❌ remove include
};

export const getUser = (id: number) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export const createUser = (data: { name: string; email: string }) => {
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

