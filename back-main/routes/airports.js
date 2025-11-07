const express = require("express");
const router = express.Router();
const airportsController = require("../controllers/airports.js");

router.get("/", airportsController.searchAirportByInput);

module.exports = router;
