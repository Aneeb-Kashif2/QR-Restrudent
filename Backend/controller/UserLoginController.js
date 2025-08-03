const User = require("../models/User");
require("dotenv").config();
const jwt = require("jsonwebtoken");

const handleUserLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const findedUser = await User.findOne({ email, password });

        if (!findedUser) {
            // Do not use alert in Node.js
            return res.status(401).send("Invalid Username or Password");
        }

        const token = jwt.sign(
            { id: findedUser._id, role: findedUser.role },
            process.env.SECRET_KEY,
            { expiresIn: "1h" }
        );

        res.cookie("token", token, { httpOnly: true });
        console.log("Generated Token:", token);

        return res.redirect("/home");
    } catch (err) {
        console.error("Login Error:", err);
        return res.status(500).send("Something went wrong");
    }
};

module.exports = {
    handleUserLogin,
};
