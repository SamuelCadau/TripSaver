const restaurantsService = require("../services/restaurantsService");
const logger = require("../utils/logger");

const getRestaurantByLatLon = async (req, res, next) => {
  try {
    const queryParams = req.query;
    const restaurants = await restaurantsService.getRestaurantByLatLon(
      queryParams
    );
    res.json(restaurants);
  } catch (error) {
    logger.error("Failed to search restaurants", error);
    const err = new Error("Unable to retrieve restaurants.");
    err.status = error.status || error.response?.status || 500;
    next(err);
  }
};

module.exports = {
  getRestaurantByLatLon,
};
