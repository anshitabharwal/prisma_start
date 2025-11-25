import prisma from "../models/prismaClient";
export const getAllPosts = async () => {
    return prisma.post.findMany({ include: { author: true } });
};
export const createPost = async (data) => {
    return prisma.post.create({ data });
};
