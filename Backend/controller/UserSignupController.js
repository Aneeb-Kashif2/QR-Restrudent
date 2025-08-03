const User = require("../models/User");

const handleUserSignup = async (req , res) =>{
   
   try{
    const {name , email , password } = req.body;
    const newUser = await User.create({
        name ,
        email,
        password,
    });
    // return res.redirect("/login");
       return res.status(201).json({ message: "User created successfully" });
    }
    catch (error){
        console.error("Signup Error:", error);
        return res.status(500).send("Signup failed");
    }
}

module.exports = {
    handleUserSignup
}