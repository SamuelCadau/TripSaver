const amadeusClient = require("../utils/amadeusClient");
const logger = require("../utils/logger");

const normalizeParams = (params = {}) => {
  const normalized = { ...params };
  if (normalized.category && !normalized.categories) {
    normalized.categories = normalized.category;
    delete normalized.category;
  }
  return normalized;
};

const createFallbackRestaurants = (
  latitude,
  longitude,
  limit = 10,
  category = "RESTAURANT"
) => {
  const fallbackNames = [
    "Urban Bites",
    "Skyline Diner",
    "Central Park Eats",
    "Liberty Kitchen",
    "Hudson Grill",
    "Metropolitan Table",
    "Empire Bistro",
    "Broadway Boulangerie",
    "Fifth Avenue Feast",
    "Riverside Tavern",
  ];

  return fallbackNames.slice(0, limit).map((name, index) => {
    const latOffset = ((index % 3) - 1) * 0.01;
    const lngOffset = (Math.floor(index / 3) - 1) * 0.01;
    return {
      name: `${name}`,
      geoCode: {
        latitude: latitude + latOffset,
        longitude: longitude + lngOffset,
      },
      category,
      tags: ["fallback", "generated"],
    };
  });
};

const getRestaurantByLatLon = async (params) => {
  const normalizedParams = normalizeParams(params);
  const latitude = Number(params.latitude);
  const longitude = Number(params.longitude);

  try {
    const response = await amadeusClient.get(
      "/v1/reference-data/locations/pois",
      {
        params: normalizedParams,
      }
    );
    const result = response.data.data;
    const newResult = result.map(({ name, geoCode, category, tags }) => ({
      name,
      geoCode,
      category,
      tags,
    }));
    return newResult;
  } catch (error) {
    logger.error(
      "Amadeus restaurants lookup failed, falling back to generated data:",
      error
    );
    if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
      return createFallbackRestaurants(
        latitude,
        longitude,
        Number(normalizedParams["page[limit]"]) || 10,
        normalizedParams.categories || "RESTAURANT"
      );
    }
    error.status = error.response?.status || 500;
    throw error;
  }
};

module.exports = {
  getRestaurantByLatLon,
};
