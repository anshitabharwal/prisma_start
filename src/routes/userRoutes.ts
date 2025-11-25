import { Router } from "express";
import * as userController from "../controllers/userController";

const router = Router();

router.get("/", userController.list);              // Read all
router.get("/:id", userController.getOne);         // Read one
router.post("/", userController.create);           // Create
router.post("/:id/update", userController.update); // Update
router.post("/:id/delete", userController.deleteUser);

export default router;
