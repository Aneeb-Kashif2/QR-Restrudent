const express = require("express");

const AllDish = require("../models/allDishSchema");

const findAllDishes = async (req , res ) => {
    try {
     const all = await AllDish.find();

     res.json(all);

    }

    catch(err){
res.status(500).json({ message: 'Server error' });
    }
}

module.exports = {
    findAllDishes
}