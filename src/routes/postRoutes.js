const express = require("express");

const {
    createPost,
    likePost,
    deletePost,
    getAllPosts
} = require("../controllers/PostController");
const {
    authenticate
} = require("../middleware/authMiddleware");


const router = express.Router();

router.post("/", authenticate, createPost)
router.put("/:postId/like", authenticate, likePost)
router.delete("/:postId", authenticate, deletePost)
router.get("/", getAllPosts)


module.exports = router;