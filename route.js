const express = require("express");
const router = express.Router();

const { login } = require("./authcontroller");
const { createRequest } = require("./controller");
const { auth } = require("./authmiddleware");

// PUBLIC ROUTE
router.post("/login", login);

// PROTECTED ROUTE
router.post("/request", auth, createRequest);

module.exports = router;
