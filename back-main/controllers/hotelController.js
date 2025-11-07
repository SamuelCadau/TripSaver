const hotelService = require("../services/hotelService");
const logger = require("../utils/logger");

const searchHotelsByCity = async (req, res, next) => {
  try {
    const { cityCode, radius, radiusUnit, hotelSource, ratings, amenities } =
      req.query;
    const hotels = await hotelService.searchHotelsByCity({
      cityCode,
      radius,
      radiusUnit,
      hotelSource,
      ratings,
      amenities,
    });

    const hotelPromises = hotels.data.map(async (hotel) => {
      const {
        chainCode,
        dupeId,
        iataCode,
        hotelId,
        address,
        ...filteredHotel
      } = hotel;

      // Extraire lat et lng de l'objet geoCode
      const { latitude: lat, longitude: lng } = filteredHotel.geoCode;

      try {
        const address = await hotelService.getHotelAddress({ lat, lng });
        filteredHotel.formattedAddress = address;
      } catch (error) {
        logger.warn(
          `Error fetching address for hotel ${filteredHotel.name}:`,
          error
        );
      }
      return filteredHotel;
    });

    // Attendre que toutes les requêtes d'adresse soient terminées
    const filteredHotels = await Promise.all(hotelPromises);

    res.status(200).json(filteredHotels);
  } catch (error) {
    logger.error("Failed to search hotels by city", error);
    const err = new Error("Unable to retrieve hotels for this city.");
    err.status = error.response?.status || 500;
    next(err);
  }
};

const searchHotelsByGeocode = async (req, res, next) => {
  try {
    const {
      cityCode,
      latitude,
      longitude,
      radius,
      radiusUnit,
      chainCodes,
      amenities,
      ratings,
      hotelSource,
    } = req.query;
    const hotels = await hotelService.searchHotelsByGeocode({
      cityCode,
      latitude,
      longitude,
      radius,
      radiusUnit,
      chainCodes,
      amenities,
      ratings,
      hotelSource,
    });
    const hotelPromises = hotels.data.map(async (hotel) => {
      const {
        chainCode,
        dupeId,
        iataCode,
        hotelId,
        address,
        ...filteredHotel
      } = hotel;

      const { latitude: lat, longitude: lng } = filteredHotel.geoCode;

      try {
        const address = await hotelService.getHotelAddress({ lat, lng });
        filteredHotel.formattedAddress = address;
      } catch (error) {
        logger.warn(
          `Error fetching address for hotel ${filteredHotel.name}:`,
          error
        );
      }
      return filteredHotel;
    });

    const filteredHotels = await Promise.all(hotelPromises);

    res.status(200).json(filteredHotels);
  } catch (error) {
    if (Array.isArray(error)) {
      error.forEach((err) => logger.error(err.message));
    } else if (error?.message) {
      logger.error(error.message);
    } else {
      logger.error("Failed to search hotels by geocode", error);
    }
    const err = new Error("Unable to retrieve hotels by geocode.");
    err.status = error.response?.status || 500;
    next(err);
  }
};

module.exports = {
  searchHotelsByCity,
  searchHotelsByGeocode,
};
