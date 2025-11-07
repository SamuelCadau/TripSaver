const express = require("express");
const flightsController = require("../controllers/flightsController");

const router = express.Router();

router.get("/", flightsController.searchFlights);

module.exports = router;
