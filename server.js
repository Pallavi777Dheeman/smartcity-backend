const express = require("express");
const connectdb = require("./config");
const app = express();
app.use(express.json());
connectdb();
app.get("/",(req , res)=> {
    res.send("Api is running");
});
app.listen(5000);
const route = require("./route");
app.use("/api", route);

