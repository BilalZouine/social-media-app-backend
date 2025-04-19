const express = require("express");

const {
    createPost,
    likePost,
    deletePost,
    getAllPosts,
    getFeed,
    getUserPosts,
    getTrendingTopics,
    getPopularPost,
    getTrendingPost
} = require("../controllers/PostController");
const {
    authenticate
} = require("../middleware/authMiddleware");


const router = express.Router();
router.get("/trending/topics", getTrendingTopics)
router.get("/trending", getTrendingPost)

router.get("/popular", authenticate, getPopularPost);router.get("/", getAllPosts)
router.get("/feed", authenticate, getFeed);
router.post("/", authenticate, createPost)
router.put("/:postId/like", authenticate, likePost)
router.get("/user/:userId/", authenticate, getUserPosts);
router.delete("/:postId", authenticate, deletePost)




module.exports = router;