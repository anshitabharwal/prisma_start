import * as postService from "../services/postService";
export const listPosts = async (req, res) => {
    const posts = await postService.getAllPosts();
    res.render("posts", { posts });
};
export const createPost = async (req, res) => {
    const { title, content, authorId } = req.body;
    await postService.createPost({ title, content, authorId: Number(authorId) });
    res.redirect("/posts");
};
