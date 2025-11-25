import * as userService from "../services/userServices";
// ---------------- LIST USERS ----------------
export const listUsers = async (req, res) => {
    const users = await userService.getAllUsers(); // service method
    res.render("users", { users });
};
// ---------------- SHOW CREATE FORM ----------------
export const showCreateForm = (req, res) => {
    res.render("userForm");
};
// ---------------- CREATE USER ----------------
export const createUser = async (req, res) => {
    const { name, email } = req.body;
    await userService.createUser({ name, email }); // service method
    res.redirect("/users");
};
// ---------------- DELETE USER ----------------
export const deleteUser = async (req, res) => {
    const id = Number(req.params.id);
    await userService.deleteUser(id); // service method
    res.redirect("/users");
};
export function list(arg0, list) {
    throw new Error("Function not implemented.");
}
export function getOne(arg0, getOne) {
    throw new Error("Function not implemented.");
}
export function create(arg0, create) {
    throw new Error("Function not implemented.");
}
export function update(arg0, update) {
    throw new Error("Function not implemented.");
}
