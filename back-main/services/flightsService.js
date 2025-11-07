const amadeusClient = require("../utils/amadeusClient");

const searchFlights = async (params) => {
  const response = await amadeusClient.get("/v2/shopping/flight-offers", {
    params,
  });
  let result = [];
  for (const res of response.data.data) {
    delete res.itineraries.duration;
    let data = {
      id: res.id,
      oneWay: res.oneWay,
      itineraries: {
        departureFlight: res.itineraries[0],
        returnFlight: res.itineraries[1],
      },

      price: res.price,
      validatingAirlineCodes: res.validatingAirlineCodes,
      travelerPricings: res.travelerPricings,
    };
    delete data.itineraries.departureFlight.duration;
    delete data.itineraries.returnFlight.duration;
    delete data.price.fees;
    for (const item of data.itineraries.departureFlight.segments) {
        // const carriersDict = response.data.dictionaries.carriers;
        // if (carriersDict[res.validatingAirlineCodes]) {
        //   item.carrierCode = carriersDict[res.validatingAirlineCodes];
        // }
        delete item.number;
        delete item.aircraft;
        delete item.operating;
        delete item.blacklistedInEU;
    }
    for (const item of data.itineraries.returnFlight.segments) {
        // const carriersDict = response.data.dictionaries.carriers;
        // if (carriersDict[res.validatingAirlineCodes]) {
        //   item.carrierCode = carriersDict[res.validatingAirlineCodes];
        // }
        delete item.number;
        delete item.aircraft;
        delete item.operating;
        delete item.blacklistedInEU;
    }
    for (const item of data.travelerPricings) {
        delete item.fareDetailsBySegment;
    }
    result.push(data);
  }
  // let dictionaries = {
  //   dictionaries: response.data.dictionaries,
  // };
  // result.push(dictionaries);
  return result;
};

module.exports = {
  searchFlights,
};
