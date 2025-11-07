const flightsService = require("../services/flightsService");
const logger = require("../utils/logger");

const searchFlights = async (req, res, next) => {
  try {
    const queryParams = req.query;
    const flights = await flightsService.searchFlights(queryParams);
    res.json(flights);
  } catch (error) {
    logger.error("Failed to search flights", error);
    const err = new Error("Unable to retrieve flights.");
    err.status = error.response?.status || 500;
    next(err);
  }
};

module.exports = {
    searchFlights,
};
