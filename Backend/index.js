require('dotenv').config();


const express = require('express');
const {connectToMongoDB} = require('./connect');



const app = express();


connectToMongoDB(process.env.MONGO_URI)
    .then(() => {
        console.log("MONGO CONNECTED")
    });


app.use(express.json());


app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT || 8000}`);
});
