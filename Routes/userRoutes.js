const express = require("express");
const router = express.Router();

const { signup, login } = require("../Controller/userController");
const { getCoins, storeHistory, getHistoryByCoin } = require("../Controller/coinController");

// Authentication routes
router.post("/signup", signup);
router.post("/login", login);

// Crypto data routes
router.get("/coins", getCoins);
router.post("/history", storeHistory);
router.get("/history/:coinId", getHistoryByCoin);

module.exports = router;
