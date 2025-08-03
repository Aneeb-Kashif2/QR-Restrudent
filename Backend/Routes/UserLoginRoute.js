const {handleUserLogin} = require("../controller/UserLoginController");

const {isLoggin} = require("../middleware/authenticateUser");

const express = require("express");
const route = express.Router();

route.post("/" , handleUserLogin);


module.exports = route;