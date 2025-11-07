const amadeusClient = require("../utils/amadeusClient");
const axios = require("axios");
const restaurantsService = require("../services/restaurantsService");
const hotelService = require("../services/hotelService");

jest.mock("../utils/amadeusClient", () => ({
  get: jest.fn(),
}));

jest.mock("axios", () => ({
  get: jest.fn(),
}));

const originalEnv = process.env;

beforeEach(() => {
  process.env = { ...originalEnv };
});

afterAll(() => {
  process.env = originalEnv;
});

describe("restaurantsService", () => {
  it("returns sanitized data from Amadeus", async () => {
    const apiResponse = {
      data: {
        data: [
          {
            name: "Test Resto",
            geoCode: { latitude: 1, longitude: 2 },
            category: "RESTAURANT",
            tags: ["tag"],
            extraneous: true,
          },
        ],
      },
    };
    amadeusClient.get.mockResolvedValue(apiResponse);

    const result = await restaurantsService.getRestaurantByLatLon({
      latitude: "1",
      longitude: "2",
      categories: "RESTAURANT",
    });

    expect(amadeusClient.get).toHaveBeenCalledWith(
      "/v1/reference-data/locations/pois",
      expect.objectContaining({ params: expect.objectContaining({ categories: "RESTAURANT" }) })
    );
    expect(result).toEqual([
      {
        name: "Test Resto",
        geoCode: { latitude: 1, longitude: 2 },
        category: "RESTAURANT",
        tags: ["tag"],
      },
    ]);
  });

  it("falls back to generated data when Amadeus fails", async () => {
    const error = new Error("fail");
    error.status = 500;
    amadeusClient.get.mockRejectedValue(error);

    const result = await restaurantsService.getRestaurantByLatLon({
      latitude: "1",
      longitude: "2",
      "page[limit]": 2,
    });

    expect(result).toHaveLength(2);
    expect(result[0]).toHaveProperty("geoCode.latitude");
    expect(result[0]).toHaveProperty("geoCode.longitude");
  });

  it("rethrows errors when coordinates are invalid", async () => {
    const error = new Error("fail");
    error.status = 500;
    amadeusClient.get.mockRejectedValue(error);

    await expect(
      restaurantsService.getRestaurantByLatLon({ latitude: "foo", longitude: "bar" })
    ).rejects.toThrow(error);
  });
});

describe("hotelService", () => {
  it("returns API data for city search", async () => {
    amadeusClient.get.mockResolvedValue({ data: { hotels: [] } });

    const result = await hotelService.searchHotelsByCity({ cityCode: "PAR" });

    expect(amadeusClient.get).toHaveBeenCalledWith(
      "/v1/reference-data/locations/hotels/by-city",
      expect.objectContaining({ params: expect.objectContaining({ cityCode: "PAR" }) })
    );
    expect(result).toEqual({ hotels: [] });
  });

  it("returns API data for geocode search", async () => {
    amadeusClient.get.mockResolvedValue({ status: 200, data: { hotels: [] } });

    const result = await hotelService.searchHotelsByGeocode({ latitude: "1", longitude: "2" });

    expect(amadeusClient.get).toHaveBeenCalledWith(
      "/v1/reference-data/locations/hotels/by-geocode",
      expect.any(Object)
    );
    expect(result).toEqual({ hotels: [] });
  });

  it("throws when geocode search fails", async () => {
    amadeusClient.get.mockResolvedValue({ status: 500, data: {} });

    await expect(
      hotelService.searchHotelsByGeocode({ latitude: "1", longitude: "2" })
    ).rejects.toThrow(/status code 500/);
  });

  it("returns null address when GOOGLE_API_KEY is missing", async () => {
    delete process.env.GOOGLE_API_KEY;

    const result = await hotelService.getHotelAddress({ lat: 1, lng: 2 });

    expect(result).toBeNull();
    expect(axios.get).not.toHaveBeenCalled();
  });

  it("fetches and returns formatted address when API key is configured", async () => {
    process.env.GOOGLE_API_KEY = "test-key";
    axios.get.mockResolvedValue({
      data: { results: [{ formatted_address: "123 Main St" }] },
    });

    const result = await hotelService.getHotelAddress({ lat: 1, lng: 2 });

    expect(axios.get).toHaveBeenCalled();
    expect(result).toBe("123 Main St");
  });

  it("rejects invalid coordinates", async () => {
    await expect(hotelService.getHotelAddress({ lat: 200, lng: 0 })).rejects.toThrow(
      "Invalid latlng"
    );
  });
});
