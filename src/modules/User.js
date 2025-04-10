const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({

    username: { type: String, require: true, unique: true },
    email: { type: String, require: true, unique: true },
    password: { type: String, require: true },
    avatare: { type: String, default: "" },
    bio: { type: String, default: "" }

}, { timeseries: true })

module.exports = mongoose.exports("User", UserSchema);