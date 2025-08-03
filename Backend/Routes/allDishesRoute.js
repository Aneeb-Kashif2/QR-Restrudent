const express = require("express");

const {findAllDishes} = require("../controller/allDishesController");

const route = express.Router();

route.get("/" ,findAllDishes );


module.exports = route