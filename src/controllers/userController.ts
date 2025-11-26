import { Request, Response } from "express";
import * as userService from "../services/userServices";

export const listUsers = async (req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  res.json(users);
};

export const getUser = async (req: Request, res: Response) => {
  const user = await userService.getUser(Number(req.params.id));
  res.json(user);
};

export const createUser = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const newUser = await userService.createUser({ name, email });
  res.json(newUser);
};

export const updateUser = async (req: Request, res: Response) => {
  const updatedUser = await userService.updateUser(Number(req.params.id), req.body);
  res.json(updatedUser);
};

export const deleteUser = async (req: Request, res: Response) => {
  const deletedUser = await userService.deleteUser(Number(req.params.id));
  res.json({
    message: "User deleted successfully",
    deletedUser,
  });
};