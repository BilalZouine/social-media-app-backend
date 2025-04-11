const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
require('dotenv').config();
const User = require("../modules/User");

const JWT_SECRET = process.env.JWT_SECRET;


exports.register = async (req, res) => {
    try {

        const emailErrorMessage = "this email alredy exist!";
        const userNameErrorMessage = "this user name alredy exist!";
        const { username, email, password } = req.body

        const existUser = await User.findOne({
            $or: [{ email }, { username }]
        })

        if (existUser) return res.status(404).json({
            errors: existUser.email === email && existUser.username === username ?
                { error1: emailErrorMessage, error2: userNameErrorMessage } :
                existUser.email === email ?
                    { error: emailErrorMessage } :
                    { error: userNameErrorMessage }
        })


        const hashPassword = await bcrypt.hash(password, 10);

        const user = await new User({ username, email, password: hashPassword })
            .save();

        const userObj = user.toObject()
        delete userObj.password
        res.status(201)
            .json({ message: "the user has created successfully", userObj });

    } catch (error) {
        res.status(500).json({ error: "interval server error" });
    }

};



