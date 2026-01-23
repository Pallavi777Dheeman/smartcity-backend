const express = require("express");
const router = express.Router();

const { register, login } = require("./authcontroller");
const { createRequest, getRequest } = require("./controller");

// auth
router.post("/register", register);
router.post("/login", login);

// requests (NO AUTH for now – keep simple)
router.post("/request", createRequest);
router.get("/requests", getRequest);

module.exports = router;
