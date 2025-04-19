const mongoose = require("mongoose");

const PostSchema = mongoose.Schema({
    content: { type: String, required: true },
    image: { type: String },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    likes: [
        { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" }
    ],
    comments: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Comment", required: true }
    ],
    hashtags: [{ type: String }],
}, {
    timestamps: true
})


module.exports = mongoose.model("Post", PostSchema);


