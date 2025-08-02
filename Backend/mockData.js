require('dotenv').config(); // Load environment variables
const mongoose = require("mongoose");
const AllDish = require("./models/allDishSchema");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/QR-RESTRUDENT";

const mockDishes = [
    {
        name: "Chicken Biryani",
        price: 250,
        image: "https://example.com/images/biryani.jpg"
    },
    {
        name: "Beef Burger",
        price: 180,
        image: "https://example.com/images/burger.jpg"
    },
    {
        name: "Zinger Burger",
        price: 200,
        image: "https://example.com/images/zinger.jpg"
    },
    {
        name: "Fries",
        price: 100,
        image: "https://example.com/images/fries.jpg"
    },
    {
        name: "Pepsi",
        price: 50,
        image: "https://example.com/images/pepsi.jpg"
    },
];

async function seedDatabase() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected.");

        await AllDish.deleteMany(); // optional: clear previous data
        await AllDish.insertMany(mockDishes);

        console.log("Mock dishes inserted.");
        process.exit(); // Exit the script
    } catch (error) {
        console.error("Error inserting mock data:", error);
        process.exit(1);
    }
}

seedDatabase();
