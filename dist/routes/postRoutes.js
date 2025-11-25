import { Router } from "express";
import * as postController from "../controllers/postControllers";
const router = Router();
router.get("/", postController.listPosts);
router.post("/", postController.createPost);
export default router;
