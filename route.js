const express = require("express");
const router = express.Router();
router.post("/test", (req, res) => {
  console.log("TEST ROUTE HIT");
  res.json({ message: "test ok" });
});

const { login, register } = require("./authcontroller");
const {
  createRequest,
  getRequest,
  updateStatus,
} = require("./controller");

const { auth } = require("./authmiddleware");

// auth routes
router.post("/register", register);
router.post("/login", login);

// protected routes
router.post("/request", auth, createRequest);
router.get("/requests", auth, getRequest);
router.patch("/requests/:id", auth, updateStatus);

module.exports = router;
