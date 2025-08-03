const jwt = require("jsonwebtoken");
require("dotenv").config(); // Load environment variables

const isLoggin = async (req , res , next) =>{
       const token = req.cookies.token;
       if(!token) {
        alert("User need to login first");
        return res.redirect("/login");
       }

       try
       {
        const decoded = jwt.verify(token , SECRET_KEY);
       req.user = decoded;
       next();

       }
       catch(err){

        console.log("error is caught" , err)
        return res.redirect("/login");
       }
}

module.exports=
{
isLoggin
}