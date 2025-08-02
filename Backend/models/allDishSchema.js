const mongoose = require("mongoose");

const allDishSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        unique : true,
    },
    price : {
        type : Number,
        required : true,
    },
    image :{
        type : String,
        required : true,
    }

});

const AllDish = mongoose.model('AllDish', allDishSchema);

module.exports = AllDish;