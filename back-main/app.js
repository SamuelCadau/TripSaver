const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const airportsRoutes = require("./routes/airports");
const hotelRoutes = require("./routes/hotelRoutes");
const flightRoutes = require("./routes/flightsRoutes");
const restaurantRoutes = require("./routes/restaurantsRoutes");
const logger = require("./utils/logger");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/healthz", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/airports", airportsRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/flights", flightRoutes);
app.use("/api/restaurants", restaurantRoutes);

app.use((req, res, next) => {
  if (res.headersSent) {
    return next();
  }
  res.status(404).json({ error: "Not Found" });
});

app.use((err, _req, res, _next) => {
  logger.error("Unhandled error", err);
  const status = Number.isInteger(err.status) ? err.status : 500;
  const defaultMessage = status >= 500 ? "Internal Server Error" : "Request failed";
  const message =
    typeof err.message === "string" && err.message.trim().length > 0
      ? err.message
      : defaultMessage;
  res.status(status).json({ error: message });
});

module.exports = app;
