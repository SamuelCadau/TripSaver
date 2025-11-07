import type {Config} from 'jest';

const config: Config = {
  verbose: true,
  transform: {
    "^.+\\.(ts|tsx|js|jsx)$": "ts-jest"
  },
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^.+\\.(css|less|scss)$": "babel-jest"
  },
};

export default config;
