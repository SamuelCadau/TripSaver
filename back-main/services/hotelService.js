const axios = require("axios");
const amadeusClient = require("../utils/amadeusClient");
const logger = require("../utils/logger");

const searchHotelsByCity = async ({
  cityCode,
  radius,
  radiusUnit,
  hotelSource,
  ratings,
  amenities,
}) => {
  const response = await amadeusClient.get(
    "/v1/reference-data/locations/hotels/by-city",
    {
      params: {
        cityCode,
        //radius: 30,
        radiusUnit,
        hotelSource,
        ratings,
        amenities,
      },
    }
  );

  return response.data;
};

const getHotelAddress = async ({ lat, lng }) => {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (
    typeof lat !== "number" ||
    typeof lng !== "number" ||
    lat < -90 ||
    lat > 90 ||
    lng < -180 ||
    lng > 180
  ) {
    logger.warn("Invalid latitude/longitude provided for geocoding", { lat, lng });
    throw new Error("Invalid latlng");
  }
  if (!apiKey) {
    logger.warn("GOOGLE_API_KEY is not set. Skipping reverse geocoding lookup.");
    return null;
  }
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`
    );

    if (
      response.data &&
      response.data.results &&
      response.data.results.length > 0
    ) {
      const formattedAddress = response.data.results[0].formatted_address;
      return formattedAddress;
    }
  } catch (error) {
    logger.error("Reverse geocoding request failed", error);
    error.status = error.response?.status || 500;
    throw error;
  }
};

const searchHotelsByGeocode = async (queryParams) => {
  try {
    const {
      latitude,
      longitude,
      radius,
      radiusUnit,
      chainCodes,
      amenities,
      ratings,
      hotelSource,
    } = queryParams;

    const response = await amadeusClient.get(
      "/v1/reference-data/locations/hotels/by-geocode",
      {
        params: {
          latitude,
          longitude,
          radius,
          radiusUnit,
          chainCodes,
          amenities,
          ratings,
          hotelSource,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error(
        `Error: API request failed with status code ${response.status}`
      );
    }
  } catch (error) {
    logger.error(
      `Error: Failed to fetch hotels by geocode - ${error.message}`
    );
    error.status = error.response?.status || 500;
    throw error;
  }
};

module.exports = {
  searchHotelsByCity,
  searchHotelsByGeocode,
  getHotelAddress,
};
