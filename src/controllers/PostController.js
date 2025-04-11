const { Types } = require("mongoose")
const Post = require("../modules/Post")
exports.createPost = async (req, res) => {
    const { image, content } = req.body
    const { id: userId } = req.user
    try {

        if (!content) return res.status(404).json({ error: "Le contenu ne peut pas êtrevide" });

        const post = new Post({ content, image, author: userId });
        await post.save();

        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ error: "interval server error" });

    }
}

exports.deletePost = async (req, res) => {
    const { id: userId } = req.user;
    const { postId } = req.params;
    try {

        if (!Types.ObjectId.isValid(postId)) {
            return res.status(400).json({ error: "Invalid post ID" });
        }

        const post = await Post.findById(postId);
        if (!post) return res.status(404).json({ error: 'Post introuvable' });

        if (post.author.toString() !== userId) return res.status(403).json({ error: 'Action non autorisée' });

        await post.deleteOne();
        res.json({ message: 'Post supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: "interval server error" });

    }
}

exports.likePost = async (req, res) => {
    const { id: userId } = req.user;
    const { postId } = req.params;
    try {

        if (!Types.ObjectId.isValid(postId)) {
            return res.status(400).json({ error: "Invalid post ID" });
        }

        const post = await Post.findById(postId);
        if (!post) return res.status(404).json({ error: 'Post introuvable' });

        const alreadyLiked = post.likes.includes(userId)

        if (alreadyLiked) {
            post.likes = post.likes.filter(id => userId !== id.toString())
        } else {
            post.likes.push(userId)
        }


        await post.save();
        res.json({
            message: alreadyLiked ? 'Like retiré' : 'Post liké', likes:
                post.likes.length
        });


    } catch (error) {
        res.status(500).json({ error: "interval server error" });

    }
}

exports.getAllPosts = async (req, res) => {
cc    try {
        const posts = await Post.find()
            .populate('author', 'username avatar')
            .populate({
                path: 'comments',
                populate: { path: 'author', select: 'username avatar' }
            })
            .sort({ createdAt: -1 });

        res.status(200).json(posts);
    } catch (error) {
        console.error("Error fetching posts:", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};
