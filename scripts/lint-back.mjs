import { readFileSync, readdirSync, statSync } from "fs";
import { join, relative } from "path";
import { fileURLToPath } from "url";

const SRC_DIR = fileURLToPath(new URL("../back-main", import.meta.url));
const LOGGER_PATH = fileURLToPath(
  new URL("../back-main/utils/logger.js", import.meta.url)
);

const CONSOLE_REGEX = /console\.(log|info|warn|error|debug)\s*\(/g;

const disallowed = [];

const walk = (directory) => {
  for (const entry of readdirSync(directory)) {
    if (entry === "node_modules" || entry === "coverage" || entry.startsWith(".")) {
      continue;
    }

    const absolute = join(directory, entry);
    const stats = statSync(absolute);

    if (stats.isDirectory()) {
      walk(absolute);
      continue;
    }

    if (!entry.endsWith(".js")) {
      continue;
    }

    if (absolute === LOGGER_PATH) {
      continue;
    }

    const content = readFileSync(absolute, "utf8");
    if (CONSOLE_REGEX.test(content)) {
      disallowed.push(relative(SRC_DIR, absolute));
    }
  }
};

walk(SRC_DIR);

if (disallowed.length > 0) {
  console.error("Console usage detected in back-end source files:");
  disallowed.forEach((file) => console.error(` - ${file}`));
  process.exit(1);
}

console.log("Back-end lint check passed");
