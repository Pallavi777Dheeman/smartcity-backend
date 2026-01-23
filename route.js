const express = require("express");
const router = express.Router();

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
