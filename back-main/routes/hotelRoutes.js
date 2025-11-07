const express = require("express");
const router = express.Router();
const hotelController = require("../controllers/hotelController");

router.get("/search/by-city", hotelController.searchHotelsByCity);
router.get("/search/by-geocode", hotelController.searchHotelsByGeocode);

module.exports = router;
