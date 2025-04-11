const { isValidObjectId, formatError } = require("../helpers/utils");
const Comment = require("../modules/Comment");
const Post = require("../modules/Post");


exports.addComment = async (req, res) => {
    try {
        const { postId } = req.params;
        const { text } = req.body;
        const { id: userId } = req.user;

        if (!text) return res.status(400).json(formatError("text fiels is required"));

        if (!isValidObjectId(postId)) return res.status(400).json(formatError("Invalid post ID"));

        const post = await Post.findById(postId);
        if (!post) return res.status(400).json(formatError("post not found"));


        const comment = await new Comment({ text, post: postId, author: userId })
            .save();

        post.comments.push(comment._id)

        await post.save()

        res.status(201).json(comment)
    } catch (error) {
        res.status(500).json(formatError("interval server error"))
    }
}

exports.deleteComment = async (req, res) => {
    const { commentId } = req.params;
    const { id: userId } = req.user;


    if (!isValidObjectId(commentId)) return res.status(400).json(formatError("Invalid post ID"));

    const comment = await Comment.findById(commentId);
    if (!comment) return res.status(400).json(formatError("comment not found"));

    if (comment.author.toString() !== userId) return res.status(403).json(formatError("You are not authorized to perform this action"));

    const post = await Post.findById(comment.post)
    
    post.comments = post.comments.filter(id => id.toString() !== commentId);
    await post.save()


    await comment.deleteOne();


    res.status(200).json({ message: 'Commentaire supprimé avec succès' });


}