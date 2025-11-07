import axios from "axios";
import logger from "../utils/logger";

const baseURL = process.env.BASEURL?.trim() ?? "";

if (!baseURL) {
  logger.warn("BASEURL is not set. API requests will use relative URLs.");
}

const httpClient = axios.create({
  baseURL,
  timeout: 10000,
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    logger.error("HTTP request failed", error);
    return Promise.reject(error);
  }
);

export default httpClient;
