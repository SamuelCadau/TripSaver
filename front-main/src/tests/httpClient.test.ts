import { jest } from "@jest/globals";

jest.mock("../utils/logger", () => ({
  warn: jest.fn(),
  error: jest.fn(),
}));

describe("httpClient configuration", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
    const logger = require("../utils/logger");
    (logger.warn as jest.Mock).mockReset();
    (logger.error as jest.Mock).mockReset();
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("warns when BASEURL is missing", async () => {
    const logger = require("../utils/logger");
    delete process.env.BASEURL;

    jest.isolateModules(() => {
      require("../api/httpClient");
    });

    expect(logger.warn).toHaveBeenCalledWith(
      "BASEURL is not set. API requests will use relative URLs."
    );
  });

  it("configures the axios baseURL when provided", async () => {
    const logger = require("../utils/logger");
    process.env.BASEURL = "http://localhost:3000";

    let client: any;
    jest.isolateModules(() => {
      client = require("../api/httpClient").default;
    });

    expect(client).toBeDefined();
    expect(client.defaults.baseURL).toBe("http://localhost:3000");
    expect(logger.warn).not.toHaveBeenCalled();
  });
});
