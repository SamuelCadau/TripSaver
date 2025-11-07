const amadeusClient = require("../utils/amadeusClient");

const searchAirportByInput = async (params) => {
  const response = await amadeusClient.get("/v1/reference-data/locations", {
    params,
  });
  return response.data;
};

module.exports = {
  searchAirportByInput,
};
