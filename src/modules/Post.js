const mongoose = require("mongoose");

const PostSchema = mongoose.Schema({
    content: { type: String, require: true },
    image: { type: String, require: false },
    auther: { type: mongoose.Schema.Types.ObjectId, ref: "User", require: true },
    likes: [
        { type: mongoose.Schema.Types.ObjectId, require: true, ref: "User" }
    ]
}, {
    timesTemps: true
})


module.exports = mongoose.model("Post", PostSchema);


