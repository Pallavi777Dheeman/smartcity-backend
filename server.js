const express = require("express");
const cors = require("cors");

const app = express();

// ✅ MIDDLEWARES (ORDER IS IMPORTANT)
app.use(cors());
app.use(express.json()); // 🔥 THIS WAS THE REAL ISSUE

// routes
const router = require("./route");
app.use("/api/auth", router);

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
