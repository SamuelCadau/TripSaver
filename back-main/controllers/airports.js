const airportsService = require("../services/airportsService");
const logger = require("../utils/logger");

const searchAirportByInput = async (req, res, next) => {
  try {
    const queryParams = req.query;
    const airports = await airportsService.searchAirportByInput(queryParams);
    res.json(airports);
  } catch (error) {
    logger.error("Failed to search airports", error);
    const err = new Error(
      error.response?.data?.message ||
        error.response?.data ||
        "Unable to retrieve airports."
    );
    err.status = error.response?.status || 500;
    next(err);
  }
};

module.exports = {
  searchAirportByInput,
};
