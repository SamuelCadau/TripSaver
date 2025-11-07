const ENV = process.env.NODE_ENV || "development";
const isVerbose = ENV === "development";

const createLogger = (method) => {
  if (!isVerbose) {
    return () => undefined;
  }

  return (...args) => {
    const prefix = "[TripSaver]";
    // eslint-disable-next-line no-console
    console[method](prefix, ...args);
  };
};

module.exports = {
  debug: createLogger("debug"),
  info: createLogger("info"),
  warn: createLogger("warn"),
  error: createLogger("error"),
};
