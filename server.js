require("dotenv").config();

const express = require("express");
const cors = require("cors");

app.use(cors());
app.use(express.json());

const connectdb = require("./config");

const app = express();
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});


// middleware FIRST
app.use(express.json());

// routes
const route = require("./route");
app.use("/api/auth", route);

// db
connectdb();

// test route
app.get("/", (req, res) => {
  res.send("API is running");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



