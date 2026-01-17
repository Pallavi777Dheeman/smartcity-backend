// connect mongo db and node 
const mongoose = require("mongoose");
const connectdb = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/smart_city");
        console.log("mongodb connected successfully");
    } catch (error) {
        console.log("mongodb failed to connect",error);
    }
    
};
module.exports = connectdb;
