const {handleUserSignup} = require("../controller/UserSignupController");

const express = require("express");
const route = express.Router()

route.post("/" , handleUserSignup);

module.exports = route
