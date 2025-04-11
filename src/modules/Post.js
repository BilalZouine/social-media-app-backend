const mongoose = require("mongoose");

const PostSchema = mongoose.Schema({
    content: { type: String, require: true },
    image: { type: String, require: false },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", require: true },
    likes: [
        { type: mongoose.Schema.Types.ObjectId, require: true, ref: "User" }
    ]
}, {
    timestamps: true
})


module.exports = mongoose.model("Post", PostSchema);


