const express = require("express");
const router = express.Router();

const { login, register } = require("./authcontroller");
const { createRequest } = require("./controller");
const { auth } = require("./authmiddleware");

// auth
router.post("/register", register);
router.post("/login", login);

// protected
router.post("/request", auth, createRequest);

module.exports = router;
