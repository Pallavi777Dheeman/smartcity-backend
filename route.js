const express = require("express");
const router = express.Router();

const { login, register } = require("./authcontroller");
const { createRequest, getRequest, updateStatus } = require("./controller");

const { auth } = require("./authmiddleware");

// auth
router.post("/register", register);
router.post("/login", login);

// protected
router.post("/request", auth, createRequest);
router.get("/requests", auth, getRequest);
router.patch("/requests/:id", auth, updateStatus); // For updating status


module.exports = router;
