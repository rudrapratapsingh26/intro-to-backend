import { Router } from "express";
import { createPost, getPosts, updatePost, deletePost } from "../controllers/post.controllers.js";

const router = Router();

router.route("/")
.get(getPosts)
.post(createPost);

router.route("/:id")
.patch(updatePost)
.delete(deletePost);


export default router