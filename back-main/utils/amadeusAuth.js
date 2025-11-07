const axios = require("axios");

const DEFAULT_BASE_URL = "https://test.api.amadeus.com";

const ensureProtocol = (value) =>
  value.startsWith("http://") || value.startsWith("https://")
    ? value
    : `https://${value}`;

const stripTrailingSlashes = (value) => value.replace(/\/+$/, "");

const stripVersionSuffix = (value) => value.replace(/\/v\d$/, "");

const resolveBaseUrl = () => {
  const configuredBase =
    process.env.AMADEUS_BASE_URL ||
    process.env.API_BASE_URL ||
    DEFAULT_BASE_URL;

  const normalized = stripTrailingSlashes(
    stripVersionSuffix(stripTrailingSlashes(ensureProtocol(configuredBase)))
  );

  return normalized || DEFAULT_BASE_URL;
};

const amadeusBaseUrl = resolveBaseUrl();
const amadeusV1Url = `${amadeusBaseUrl}/v1`;

let cachedToken = null;
let tokenExpiresAt = 0;

const invalidateToken = () => {
  cachedToken = null;
  tokenExpiresAt = 0;
};

const getAccessToken = async () => {
  const now = Date.now();
  if (cachedToken && now < tokenExpiresAt) {
    return cachedToken;
  }

  const clientId = process.env.AMADEUS_API_KEY || process.env.API_KEY;
  const clientSecret = process.env.AMADEUS_API_SECRET || process.env.API_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error(
      "Missing Amadeus API credentials. Set AMADEUS_API_KEY and AMADEUS_API_SECRET."
    );
  }

  const params = new URLSearchParams({
    grant_type: "client_credentials",
    client_id: clientId,
    client_secret: clientSecret,
  });

  const response = await axios.post(
    `${amadeusBaseUrl}/v1/security/oauth2/token`,
    params.toString(),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  cachedToken = response.data.access_token;
  const expiresIn = response.data.expires_in || 0;
  tokenExpiresAt = Date.now() + Math.max(expiresIn - 60, 0) * 1000;

  return cachedToken;
};

module.exports = {
  getAccessToken,
  invalidateToken,
  amadeusBaseUrl,
  amadeusV1Url,
};
