import { readdirSync, statSync } from "fs";
import { join, relative } from "path";
import { spawnSync } from "child_process";
import { fileURLToPath } from "url";

const ROOT = fileURLToPath(new URL("../back-main", import.meta.url));

const targets = [];

const collect = (directory) => {
  for (const entry of readdirSync(directory)) {
    if (entry === "node_modules" || entry === "coverage" || entry.startsWith(".")) {
      continue;
    }

    const absolute = join(directory, entry);
    const stats = statSync(absolute);

    if (stats.isDirectory()) {
      collect(absolute);
      continue;
    }

    if (entry.endsWith(".js")) {
      targets.push(absolute);
    }
  }
};

collect(ROOT);

for (const file of targets) {
  const result = spawnSync(process.execPath, ["--check", file], {
    stdio: "inherit",
  });

  if (result.status !== 0) {
    console.error(`Syntax check failed for ${relative(ROOT, file)}`);
    process.exit(result.status ?? 1);
  }
}

console.log("Back-end syntax check passed");
