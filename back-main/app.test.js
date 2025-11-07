const request = require("supertest");
const app = require("./app");

const flightsService = require("./services/flightsService");
const airportsService = require("./services/airportsService");
const restaurantsService = require("./services/restaurantsService");
const hotelService = require("./services/hotelService");

jest.mock("./services/flightsService");
jest.mock("./services/airportsService");
jest.mock("./services/restaurantsService");
jest.mock("./services/hotelService");

describe("GET /healthz", () => {
  it("responds with ok", async () => {
    const res = await request(app).get("/healthz");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });
});

describe("GET /api/flights", () => {
  it("returns flight results when service resolves", async () => {
    const mockResponse = [{ id: "1" }, { id: "2" }];
    flightsService.searchFlights.mockResolvedValue(mockResponse);

    const res = await request(app).get(
      "/api/flights?originLocationCode=SYD&destinationLocationCode=BKK"
    );

    expect(res.status).toBe(200);
    expect(res.body).toEqual(mockResponse);
    expect(flightsService.searchFlights).toHaveBeenCalledWith({
      originLocationCode: "SYD",
      destinationLocationCode: "BKK",
    });
  });

  it("propagates service errors with friendly message", async () => {
    const error = new Error("upstream failure");
    error.response = { status: 502 };
    flightsService.searchFlights.mockRejectedValue(error);

    const res = await request(app).get("/api/flights");

    expect(res.status).toBe(502);
    expect(res.body).toEqual({ error: "Unable to retrieve flights." });
  });
});

describe("GET /api/airports", () => {
  it("returns airports", async () => {
    const mockResponse = { data: [{ iataCode: "SYD" }] };
    airportsService.searchAirportByInput.mockResolvedValue(mockResponse);

    const res = await request(app).get("/api/airports?keyword=SYD");

    expect(res.status).toBe(200);
    expect(res.body).toEqual(mockResponse);
    expect(airportsService.searchAirportByInput).toHaveBeenCalledWith({
      keyword: "SYD",
    });
  });

  it("handles airport service failures", async () => {
    const error = new Error("bad request");
    error.response = { status: 400, data: { message: "Invalid query" } };
    airportsService.searchAirportByInput.mockRejectedValue(error);

    const res = await request(app).get("/api/airports");

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Invalid query" });
  });
});

describe("GET /api/restaurants/search/by-geocode", () => {
  it("returns restaurants from the service", async () => {
    const mockResponse = [
      { name: "Test Restaurant", geoCode: { latitude: 1, longitude: 2 } },
    ];
    restaurantsService.getRestaurantByLatLon.mockResolvedValue(mockResponse);

    const res = await request(app).get(
      "/api/restaurants/search/by-geocode?latitude=1&longitude=2"
    );

    expect(res.status).toBe(200);
    expect(res.body).toEqual(mockResponse);
    expect(restaurantsService.getRestaurantByLatLon).toHaveBeenCalledWith({
      latitude: "1",
      longitude: "2",
    });
  });

  it("handles restaurant service failures", async () => {
    const error = new Error("service unavailable");
    error.status = 504;
    restaurantsService.getRestaurantByLatLon.mockRejectedValue(error);

    const res = await request(app).get("/api/restaurants/search/by-geocode");

    expect(res.status).toBe(504);
    expect(res.body).toEqual({ error: "Unable to retrieve restaurants." });
  });
});

describe("GET /api/hotels/search/by-city", () => {
  it("hydrates hotel addresses when available", async () => {
    const mockHotels = {
      data: [
        {
          name: "Hotel One",
          geoCode: { latitude: 1, longitude: 2 },
        },
      ],
    };
    hotelService.searchHotelsByCity.mockResolvedValue(mockHotels);
    hotelService.getHotelAddress.mockResolvedValue("123 Main St");

    const res = await request(app).get("/api/hotels/search/by-city?cityCode=PAR");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([
      { name: "Hotel One", geoCode: { latitude: 1, longitude: 2 }, formattedAddress: "123 Main St" },
    ]);
    expect(hotelService.searchHotelsByCity).toHaveBeenCalledWith({
      cityCode: "PAR",
    });
    expect(hotelService.getHotelAddress).toHaveBeenCalledWith({ lat: 1, lng: 2 });
  });

  it("handles hotel service failures", async () => {
    const error = new Error("Service down");
    error.response = { status: 503 };
    hotelService.searchHotelsByCity.mockRejectedValue(error);

    const res = await request(app).get("/api/hotels/search/by-city");

    expect(res.status).toBe(503);
    expect(res.body).toEqual({ error: "Unable to retrieve hotels for this city." });
  });
});

describe("GET /api/hotels/search/by-geocode", () => {
  it("returns hotels for coordinates", async () => {
    const mockHotels = {
      data: [
        {
          name: "Geo Hotel",
          geoCode: { latitude: 3, longitude: 4 },
        },
      ],
    };
    hotelService.searchHotelsByGeocode.mockResolvedValue(mockHotels);
    hotelService.getHotelAddress.mockResolvedValue("456 Side St");

    const res = await request(app).get(
      "/api/hotels/search/by-geocode?latitude=3&longitude=4"
    );

    expect(res.status).toBe(200);
    expect(res.body).toEqual([
      { name: "Geo Hotel", geoCode: { latitude: 3, longitude: 4 }, formattedAddress: "456 Side St" },
    ]);
    expect(hotelService.searchHotelsByGeocode).toHaveBeenCalledWith({
      latitude: "3",
      longitude: "4",
    });
    expect(hotelService.getHotelAddress).toHaveBeenCalledWith({ lat: 3, lng: 4 });
  });

  it("handles hotel geocode service failures", async () => {
    const error = new Error("timeout");
    error.response = { status: 504 };
    hotelService.searchHotelsByGeocode.mockRejectedValue(error);

    const res = await request(app).get("/api/hotels/search/by-geocode");

    expect(res.status).toBe(504);
    expect(res.body).toEqual({ error: "Unable to retrieve hotels by geocode." });
  });
});
