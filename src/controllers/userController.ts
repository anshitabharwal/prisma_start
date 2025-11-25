import { Request, Response } from "express";
import * as userService from "../services/userServices";

// ---------------- LIST USERS ----------------
export const listUsers = async (req: Request, res: Response) => {
  const users = await userService.getAllUsers(); // service method
  res.render("users", { users });
};

// ---------------- SHOW CREATE FORM ----------------
export const showCreateForm = (req: Request, res: Response) => {
  res.render("userForm");
};

// ---------------- CREATE USER ----------------
export const createUser = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  await userService.createUser({ name, email }); // service method
  res.redirect("/users");
};

// ---------------- DELETE USER ----------------
export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await userService.deleteUser(id); // service method
  res.redirect("/users");
};
export function list(arg0: string, list: any) {
    throw new Error("Function not implemented.");
}

export function getOne(arg0: string, getOne: any) {
    throw new Error("Function not implemented.");
}

export function create(arg0: string, create: any) {
    throw new Error("Function not implemented.");
}

export function update(arg0: string, update: any) {
    throw new Error("Function not implemented.");
}

