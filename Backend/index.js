require('dotenv').config();
const express = require('express');
const {connectToMongoDB} = require('./connect');
const allDishes = require("./Routes/allDishesRoute");
const cors = require('cors');
const UserSignup = require("./Routes/UserSignupRoute");
const UserLogin = require("./Routes/UserLoginRoute");
const cookieParser = require("cookie-parser");
const app = express();
app.use(cors());
app.use(cookieParser());


connectToMongoDB(process.env.MONGO_URI)
    .then(() => {
        console.log("MONGO CONNECTED")
    });
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/all-dish" , allDishes);
app.use("/signup" , UserSignup)
app.use("/login" , UserLogin);
app.get("/login", (req, res) => {
    res.send("This is login page, but you should not serve HTML from backend if using React");
});


app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT || 8000}`);
});
