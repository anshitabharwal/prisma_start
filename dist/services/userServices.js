import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export const getAllUsers = async () => {
    return prisma.user.findMany(); // ❌ remove include
};
export const getUserById = async (id) => {
    return prisma.user.findUnique({
        where: { id }, // ❌ remove include
    });
};
export const createUser = async (data) => {
    return prisma.user.create({ data });
};
export const updateUser = async (id, data) => {
    return prisma.user.update({
        where: { id },
        data,
    });
};
export const deleteUser = async (id) => {
    return prisma.user.delete({
        where: { id },
    });
};
