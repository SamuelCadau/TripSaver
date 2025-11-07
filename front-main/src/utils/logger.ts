type LogArgs = unknown[];

const resolveMode = (): string => {
  if (typeof process !== "undefined" && process.env) {
    return process.env.NODE_ENV || process.env.MODE || "";
  }
  return "";
};

const mode = resolveMode();
const isDev = mode === "development" || mode === "";

const createLoggerMethod = (method: 'log' | 'info' | 'warn' | 'error' | 'debug') => {
  if (!isDev) {
    return (..._args: LogArgs) => undefined;
  }

  return (...args: LogArgs) => {
    const prefix = '[TripSaver]';
    // eslint-disable-next-line no-console
    console[method](prefix, ...args);
  };
};

const logger = {
  log: createLoggerMethod('log'),
  info: createLoggerMethod('info'),
  warn: createLoggerMethod('warn'),
  error: createLoggerMethod('error'),
  debug: createLoggerMethod('debug'),
};

export default logger;
