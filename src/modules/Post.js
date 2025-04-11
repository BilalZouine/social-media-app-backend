const mongoose = require("mongoose");

const PostSchema = mongoose.Schema({
    title: { type: String, require: true },
    image: { type: String, require: false },
    auther: { type: mongoose.Schema.types.ObjectId, ref: "User", require: true },
    likes: [
        { type: mongoose.Schema.types.ObjectId, require: true, ref: "User" }
    ]
}, {
    timesTemps: true
})


module.exports = mongoose.model("Post", PostSchema);


