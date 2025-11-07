const axios = require("axios");
const {
  getAccessToken,
  invalidateToken,
  amadeusBaseUrl,
} = require("./amadeusAuth");

const client = axios.create({
  baseURL: amadeusBaseUrl,
});

client.interceptors.request.use(
  async (config) => {
    const token = await getAccessToken();
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

client.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !error.config.__isRetryRequest) {
      invalidateToken();
      const token = await getAccessToken();
      const retryConfig = {
        ...error.config,
        __isRetryRequest: true,
        headers: {
          ...(error.config.headers || {}),
          Authorization: `Bearer ${token}`,
        },
      };
      return client.request(retryConfig);
    }
    return Promise.reject(error);
  }
);

module.exports = client;
