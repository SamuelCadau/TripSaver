import { readFileSync, readdirSync, statSync } from "fs";
import { join, relative } from "path";
import { fileURLToPath } from "url";

const SRC_DIR = fileURLToPath(new URL("../front-main/src", import.meta.url));
const LOGGER_PATH = fileURLToPath(
  new URL("../front-main/src/utils/logger.ts", import.meta.url)
);

const CONSOLE_REGEX = /console\.(log|info|warn|error|debug)\s*\(/g;

const disallowedUsages = [];

const walk = (directory) => {
  for (const entry of readdirSync(directory)) {
    if (entry === "node_modules" || entry.startsWith(".")) {
      continue;
    }

    const absolute = join(directory, entry);
    const stats = statSync(absolute);

    if (stats.isDirectory()) {
      walk(absolute);
      continue;
    }

    if (!/\.(t|j)sx?$/.test(entry)) {
      continue;
    }

    if (absolute === LOGGER_PATH) {
      continue;
    }

    const content = readFileSync(absolute, "utf8");
    if (CONSOLE_REGEX.test(content)) {
      disallowedUsages.push(relative(SRC_DIR, absolute));
    }
  }
};

walk(SRC_DIR);

if (disallowedUsages.length > 0) {
  console.error("Console usage detected in front-end source files:");
  disallowedUsages.forEach((file) => console.error(` - ${file}`));
  process.exit(1);
}

console.log("Front-end lint check passed");
