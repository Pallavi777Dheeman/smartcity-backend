const mongoose = require("mongoose");

const connectdb = async () => {
    try {
        // MongoDB Atlas connection string
        const uri = "mongodb+srv://dheemanpallavi8_db_user:Amethiya%4012@smart-city-cluster.16n8dgc.mongodb.net/smart_city";

        await mongoose.connect(uri); // no extra options needed

        console.log("MongoDB Atlas connected successfully");
    } catch (error) {
        console.log("MongoDB connection failed:", error);
    }
};

module.exports = connectdb;


